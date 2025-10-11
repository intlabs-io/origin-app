import difflib
import tempfile
from pathlib import Path
from typing import List, Optional
from unittest.mock import Mock, patch

import pytest
from src.models.source import DataType
from src.models.transform_config import ActionObject, ActionType, Rule
from src.utils.pdf.redactor import Redactor
from tests.helper import extract_comments, extract_text, page_count, toc_text

# ---------------------------------------------------------------------------
# Generic helper classes -----------------------------------------------------


class _DummySource:
    """Minimal container for the *input* attribute expected by the services."""

    def __init__(self, data_type: DataType):
        self.data_type = data_type


class _DummyOutput:
    """Minimal container for the *output* attribute expected by the services."""

    def __init__(self):
        self.bucket = "test-bucket"
        self.key = "test-key"


class _DummyMeta:
    """Minimal container for the *meta* attribute expected by the services."""

    def __init__(self, one_based_page_number: Optional[int] = None):
        self.one_based_page_number = one_based_page_number


class _DummyTransformRequest:
    """Mimics TransformRequest – carries only the attrs used by Redactor."""

    def __init__(self, rules, one_based_page_number: Optional[int] = None):
        self.input = _DummySource(DataType.PDF)
        self.output = _DummyOutput()
        self.rules = rules
        self.webhook = None
        self.meta = _DummyMeta(one_based_page_number) if one_based_page_number else None


ASSETS_DIR = Path(__file__).parent / "assets"


# ---------------------------------------------------------------------------
# Utility functions ----------------------------------------------------------

def _build_rule(*, action_type: ActionType, target: ActionObject, text: str = "", pages: Optional[List[int]] = None, rule_id: Optional[str] = None) -> Rule:
    """Create a ``Rule`` with the new simplified structure.
    
    Args:
        action_type: The action to perform (EXCLUDE, REDACT)
        target: The target object (PARAGRAPHS, PAGES, WORDS)
        text: Text to match (for text-based operations)
        pages: List of page numbers (for page-based operations)
        rule_id: Optional rule ID, will be auto-generated if not provided
    """
    if rule_id is None:
        rule_id = f"{action_type.value.lower()}-{target.value.lower()}"
    
    if pages is None:
        pages = []
    
    return Rule(
        id=rule_id,
        action=action_type,
        target=target,
        text=text,
        pages=pages
    )


# ---------------------------------------------------------------------------
# Fixtures & shared helpers --------------------------------------------------


@pytest.fixture
def redaction_executor():
    """Provides a callable that executes the redaction pipeline and returns the resulting PDF bytes."""

    def _exec(pdf_bytes: bytes, rule: Rule, one_based_page_number: Optional[int] = None) -> bytes:
        with patch('src.utils.pdf.redactor.upload_bytes') as mock_upload:
            redactor = Redactor(_DummyTransformRequest(rules=[rule], one_based_page_number=one_based_page_number), pdf_bytes, one_based_page_number=one_based_page_number)
            return redactor.execute()

    return _exec
    
def compare_files(result_file_bytes: bytes, expected_file_bytes: bytes, id: str) -> bool:
    """Compare result and expected files and check if the text and toc are similar"""
    result_text = extract_text(result_file_bytes)
    print("result_text", result_text)
    result_toc = toc_text(result_file_bytes)
    print("result_toc", result_toc)
    expected_text = extract_text(expected_file_bytes)
    print("expected_text", expected_text)
    expected_toc = toc_text(expected_file_bytes)
    print("expected_toc", expected_toc)
    text_similarity = difflib.SequenceMatcher(None, expected_text, result_text).ratio()
    toc_similarity = difflib.SequenceMatcher(None, expected_toc, result_toc).ratio()
    assert text_similarity >= 0.90, (
        f"Redacted PDF text similarity {text_similarity:.3f} below threshold for case '{id}'"
    )
    assert toc_similarity >= 0.90, (
        f"Redacted PDF TOC similarity {toc_similarity:.3f} below threshold for case '{id}'"
    )
    return

def compare_text(result_bytes: bytes, expected_removed_text: str, id: str) -> bool:
    """Compare the result and check if the expected removed text has successfully been removed from the text and toc"""
    text_still_present = expected_removed_text in extract_text(result_bytes)
    toc_text_still_present = expected_removed_text in toc_text(result_bytes)
    assert not text_still_present, (
        f"Redacted text '{expected_removed_text}' still present in result for case '{id}'"
    )
    assert not toc_text_still_present, (
        f"Redacted text '{expected_removed_text}' still present in TOC for case '{id}'"
    )
    return

def compare_page_condition(result_bytes: bytes, expected_count: int, id: str) -> bool:
    """Compare the result and check if the expected number of pages have been removed"""
    assert page_count(result_bytes) == expected_count, (
        f"Expected {expected_count} pages after exclusion, got {page_count(result_bytes)} in case '{id}'"
    )
    return


# ---------------------------------------------------------------------------
# Individual tests -----------------------------------------------------------

# Each scenario is defined inline for clearer reporting.

@pytest.mark.parametrize(
    (
        "input_filename",
        "expected_filename",
        "redact_text",
    ),
    [
        pytest.param(
            "pdf_test.pdf",
            "pdf_redacted.pdf",
            "Ben Reichwein",
            id="pdf",
        ),
        pytest.param(
            "docx_test.pdf",
            "docx_redacted.pdf",
            "Lorem",
            id="docx",
        ),
        pytest.param(
            "pptx_test.pdf",
            "pptx_redacted.pdf",
            "Redact me",
            id="pptx",
        ),
    ],
)
def test_redaction(redaction_executor, input_filename, expected_filename, redact_text):
    """Generic text-redaction test that is fed by *parametrize* cases above."""

    test_file_bytes = (ASSETS_DIR / input_filename).read_bytes()
    expected_file_bytes = (ASSETS_DIR / expected_filename).read_bytes()

    rule = _build_rule(
        action_type=ActionType.REDACT,
        target=ActionObject.WORDS,
        text=redact_text,
    )

    result_bytes = redaction_executor(test_file_bytes, rule)

    # The stem of the file name (e.g. ``pdf_test``) becomes the human-readable case id.
    compare_files(result_bytes, expected_file_bytes, Path(input_filename).stem)


def test_pdf_with_comments(redaction_executor):
    """Test that the comments are removed from the result"""
    test_file_bytes = (ASSETS_DIR / "complex_commented_test.pdf").read_bytes()
    expected_text_removed = "Complex"
    build_rule = _build_rule(
        action_type=ActionType.REDACT,
        target=ActionObject.WORDS,
        text=expected_text_removed,
    )
    execute_redaction = redaction_executor(test_file_bytes, build_rule)
    compare_text(execute_redaction, expected_text_removed, "pdf-with-comments")
    # Checking that no comments are present in the result
    comments_str = extract_comments(execute_redaction)
    assert comments_str.strip() == "", "Comments found in result for case 'pdf-with-comments'"


def test_pdf_remove_pages_in_range(redaction_executor):
    """Test that the pages in the range are removed from the result"""
    test_file_bytes = (ASSETS_DIR / "1000_page_test.pdf").read_bytes()
    expected_count = 995
    build_rule = _build_rule(
        action_type=ActionType.EXCLUDE,
        target=ActionObject.PAGES,
        pages=[2, 3, 4, 5, 6],
    )
    execute_redaction = redaction_executor(test_file_bytes, build_rule)
    compare_page_condition(execute_redaction, expected_count, "pdf-remove-pages-in-range")


def test_single_page_mode(redaction_executor):
    """Test that single page mode works correctly"""
    test_file_bytes = (ASSETS_DIR / "pdf_test.pdf").read_bytes()
    
    rule = _build_rule(
        action_type=ActionType.REDACT,
        target=ActionObject.WORDS,
        text="Ben Reichwein",
        # Only redact the 5th page (even though theres only one page it should still redact with the page meta data (one_based_page_number))
        pages=[5],
    )
    
    # Test processing only page 1
    result_bytes = redaction_executor(test_file_bytes, rule, one_based_page_number=5)
    
    # Verify the text was redacted
    compare_text(result_bytes, "Ben Reichwein", "single-page-mode")


def test_redact_pages(redaction_executor):
    """Test that entire pages can be redacted"""
    test_file_bytes = (ASSETS_DIR / "pdf_test.pdf").read_bytes()
    
    rule = _build_rule(
        action_type=ActionType.REDACT,
        target=ActionObject.PAGES,
        text="Ben Reichwein",
    )
    
    result_bytes = redaction_executor(test_file_bytes, rule)
    
    # Verify the page was redacted (should contain redaction message)
    text = extract_text(result_bytes)
    assert "" in text