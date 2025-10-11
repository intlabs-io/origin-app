import io
import logging
import re
from functools import lru_cache
from typing import List, Optional

import fitz
from src.models.network import TransformRequest
from src.models.source import Source
from src.models.transform_config import ActionObject, ActionType, Rule
from src.utils.storage.storage_proxy import upload_bytes

from .partitioner import partition_pdf

logger = logging.getLogger(__name__)


class RedactorError(Exception):
    """Base exception for redactor errors with user-friendly messages."""
    pass


def normalize_text(text):
    """Normalize text by converting to lowercase and removing punctuation and symbols."""
    return re.sub(r"[^\w\s]", "", text.lower())

class Redactor:
    """
    Simplified redactor that works directly with the new Rules structure.
    
    Parameters
    ----------
    request : TransformRequest
        The request object containing rules, input and output.
    content : bytes
        The PDF content as bytes.
    page_number : Optional[int]
        If specified, only process this specific page (1-based). If None, process all pages.
    """

    def __init__(self, request: TransformRequest, content: bytes, one_based_page_number: Optional[int] = None):
        self.rules: List[Rule] = request.rules if request.rules else []
        self.input = request.input
        self.output = request.output
        self.elements = None
        self.unmodified_content = content
        self.doc = fitz.open(stream=content)
        self.one_based_page_number = one_based_page_number  # For single page mode - 1-based page numbering

    def annot_text(self, page, text, is_redaction):
        """
        Redacts or excludes the text on the page and in the Table of Contents.

        Parameters
        ----------
        doc : fitz.Document
            The document to redact the text in.
        one_based_page_number : int
            1-based page number to redact the text on.
        text : str
            The text to redact.
        is_redaction : bool
            True for redaction (black fill), False for exclusion (cross out).
        """
        if text is None:
            return
        
        # locate all text rectangles and define redaction rectangles
        for r in page.search_for(text):
            if is_redaction:
                page.add_redact_annot(r, fill=(0, 0, 0))
            else:
                page.add_redact_annot(r, cross_out=True)
        
        # Update Table of Contents
        toc = self.doc.get_toc(simple=False)
        for i in range(len(toc)):
            toc[i][1] = toc[i][1].replace(text, "**redacted**")
        self.doc.set_toc(toc)

    def annot_page(self, page, is_redaction):
        """
        Redacts or excludes the page and in the Table of Contents.

        Parameters
        ----------
        doc : fitz.Document
            The document to redact the text in.
        one_based_page_number : int
            1-based page number to redact the text on.
        text : str
            The text to redact.
        is_redaction : bool
            True for redaction (black fill), False for exclusion (cross out).
        """

        if is_redaction:
            # Create a redaction annotation covering the entire page
            width, height = page.rect.width, page.rect.height
            rect = fitz.Rect(0, 0, width, height)
            page.add_redact_annot(
                rect,
                fill=(0, 0, 0),  # Black fill for redaction
            )

            # Remove TOC entries for redacted pages
            toc = self.doc.get_toc()
            for idx in range(len(toc) - 1, -1, -1):
                toc_page = toc[idx][2]
                # If the TOC page is the same as the page number, delete the TOC item
                if toc_page == page.number + 1:
                    self.doc.del_toc_item(idx)
        else:
            # Exclude (delete) entire pages
            self.doc.delete_page(page.number)  # Convert to 0-based

    def is_phrase_in_page(self, page, text):
        """
        Check if the phrase is in the page.
        """
        # Get word positions on the page
        word_positions = page.get_text("words")
        if not word_positions:
            return False

        all_words = [normalize_text(w[4]) for w in word_positions]
        normalized_search_words = normalize_text(text).split()
        num_search_words = len(normalized_search_words)

        # Look for the text phrase in the page
        for pos_word_in_doc in range(len(all_words) - num_search_words + 1):
            phrase_found = all(
                all_words[pos_word_in_doc + pos_word_search] == normalized_search_words[pos_word_search]
                for pos_word_search in range(num_search_words)
            )
            if phrase_found:
                return True
        return False

    @lru_cache(maxsize=32)
    def get_partitions(self):
        """Call unstructured partition_pdf to get the elements of the PDF."""
        buffer = io.BytesIO(self.unmodified_content)
        return partition_pdf(buffer)


    def remove_annotations(self):
        """
        Removes the annotations from the PDF.
        """
        for page in self.doc:
            annot = page.first_annot
            while annot:
                next_annot = annot.next  # Get next annotation before potentially deleting current one
                if annot.type[0] == fitz.PDF_ANNOT_TEXT:
                    page.delete_annot(annot)
                annot = next_annot

    def should_process_page(self, one_based_page_number: int, rule: Rule) -> bool:
        """
        Helper function to determine if a page should be processed based on:
        1. Single page mode (self.one_based_page_number)
        2. Rule's page restrictions (rule.pages)
        
        Parameters
        ----------
        page_number : int
            The page number to check (1-based).
        rule : Rule
            The rule containing page restrictions.
            
        Returns
        -------
        bool
            True if the page should be processed, False otherwise.
        """
        
        # If rule specifies pages, check if the appropriate page number is in the allowed pages
        if rule.pages:
            if self.one_based_page_number is not None:
                # If we're in single page mode, check if that page is allowed
                if self.one_based_page_number not in rule.pages:
                    return False
            else:
                # If not in single page mode, check if the current page is allowed
                if one_based_page_number not in rule.pages:
                    return False
            
        return True

    def process_words_target(self, rule: Rule):
        """
        Process rules with target=WORDS.
        
        Parameters
        ----------
        rule : Rule
            The rule to process.
        """
        if not rule.text or rule.text.strip() == "":
            return

        is_redaction = rule.action == ActionType.REDACT
        
        try:
            for page in self.doc:
                one_based_page_number = page.number + 1  # Convert to 1-based page numbering
                
                # Check if this page should be processed
                if not self.should_process_page(one_based_page_number, rule):
                    continue
                
                if self.is_phrase_in_page(page, rule.text):
                    self.annot_text(page, rule.text, is_redaction)

        except Exception as e:
            raise RedactorError(f"Failed to process words: {str(e)}")

    def process_pages_target(self, rule: Rule):
        """
        Process rules with target=PAGES.
        
        Parameters
        ----------
        rule : Rule
            The rule to process.
        """
        is_redaction = rule.action == ActionType.REDACT

        try:
            for page in self.doc:
                one_based_page_number = page.number + 1  # Convert to 1-based page numbering
                
                # Check if this page should be processed
                if not self.should_process_page(one_based_page_number, rule):
                    continue

                # If the page contains the phrase, annot the page
                if self.is_phrase_in_page(page, rule.text):
                    self.annot_page(page, is_redaction)
            
        except Exception as e:
            raise RedactorError(f"Failed to process pages: {str(e)}")

    def process_paragraphs_target(self, rule: Rule):
        """
        Process rules with target=PARAGRAPHS.
        
        Parameters
        ----------
        rule : Rule
            The rule to process.
        """
        if self.elements is None:
            self.elements = self.get_partitions()

        if not rule.text or rule.text.strip() == "":
            return

        is_redaction = rule.action == ActionType.REDACT
        
        try:
            for element in self.elements:
                # Check if element has the required metadata
                if not hasattr(element.metadata, 'page_number'):
                    continue
                
                one_based_page_number = element.metadata.page_number
                
                # Check if this page should be processed
                if not self.should_process_page(one_based_page_number, rule):
                    continue
                
                # Check if the element text contains the search text
                if rule.text.lower() in element.text.lower():
                    self.annot_text(self.doc[one_based_page_number - 1], element.text, is_redaction)

        except Exception as e:
            raise RedactorError(f"Failed to process paragraphs: {str(e)}")

    def execute(self):
        """
        Execute all rules on the PDF.
        
        Returns
        -------
        bytes
            The processed PDF as bytes.
        """
        # If no rules, return original content without processing
        if not self.rules:
            logger.info("No rules provided, processing original PDF without changes")
        
        try:
            # Process each rule based on its target
            for rule in self.rules:
                if rule.target == ActionObject.WORDS:
                    self.process_words_target(rule)
                elif rule.target == ActionObject.PARAGRAPHS:
                    self.process_paragraphs_target(rule)
                elif rule.target == ActionObject.PAGES:
                    self.process_pages_target(rule)
        except Exception as e:
            if isinstance(e, RedactorError):
                raise
            raise RedactorError(f"Unexpected error during PDF processing: {str(e)}")
        
        try:
            # Clean up the document
            try:
                self.doc.scrub()
            except Exception as err:
                logger.warning("scrub() failed - falling back to garbage save: %s", err)
            
            # Remove annotations
            self.remove_annotations()
            
            # Create memory buffer for output
            buffer = io.BytesIO()
            # Save to memory buffer
            self.doc.save(buffer, garbage=4, deflate=True)
            
            # Upload buffer content to output destination
            buffer.seek(0)
            upload_bytes(self.output, buffer.getvalue())
            return buffer.getvalue()
            
        except Exception as e:
            raise RedactorError(f"Failed to save and upload processed PDF: {str(e)}")
        finally:
            self.doc.close() 