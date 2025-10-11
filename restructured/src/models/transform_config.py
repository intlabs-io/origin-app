import enum
import re
from typing import List

from pydantic import Field
from src.utils.pdf.partitioner import PDFElement

from .base import BaseSchema


class ActionType(enum.Enum):
    EXCLUDE = "EXCLUDE"
    REDACT = "REDACT"


class ActionObject(enum.Enum):
    PARAGRAPHS = "PARAGRAPHS"
    PAGES = "PAGES"
    WORDS = "WORDS"


class Rule(BaseSchema):
    id: str = Field(..., alias="id")
    action: ActionType = Field(..., alias="action")
    target: ActionObject = Field(..., alias="target")
    text: str = Field(..., alias="text")
    pages: List[int] = Field([], alias="pages")

    def passes_page(self, page: int):
        """
        Check if a page passes the page filtering criteria.
        
        Supports:
        - Individual pages: [1, 3, 5] - page must be in the list
        - Empty pages list: always passes
        
        Args:
            page: The page number to check (1-indexed)
            
        Returns:
            bool: True if the page passes the filter
        """
        # Allow pass if no pages specified
        if not self.pages:
            return True
        return page in self.pages
    
    def passes_element(self, element: PDFElement):
        """
        Check if an element passes both page and text filtering criteria.
        
        Combines page filtering and text matching:
        - Page filtering: uses passes_page logic
        - Text filtering: supports containment and regex validation
        
        Args:
            element: The PDFElement to check
            
        Returns:
            bool: True if the element passes all filters
        """
        # First check page filtering
        element_page = getattr(element.metadata, 'page_number', 1)
        if not self.passes_page(element_page):
            return False
            
        # Then check text filtering if text is specified
        if self.text and self.text.strip():
                # First try as regex pattern
            try:
                # Compile regex to validate it
                pattern = re.compile(self.text)
                return bool(pattern.search(element.text))
            except re.error:
                # Not a valid regex or user intended literal search
                return self.text.lower() in element.text.lower()
        
        # If no text filter specified, pass based on page filter only
        return True
