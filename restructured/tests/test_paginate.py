# No external I/O needed apart from reading the test asset.
from pathlib import Path
from unittest.mock import Mock, patch

import fitz  # PyMuPDF
import pytest
from src.models.credentials import (CredentialType, S3Credential, S3Resources,
                                    S3Secrets)
from src.models.network import PaginateRequest, PaginationResult
from src.models.source import DataType, S3Reference, S3Source, StorageType
from src.utils.pdf.paginate import paginate_pdf

# ---------------------------------------------------------------------------
# Dummy helper classes -------------------------------------------------------


class _DummySource:
    """Minimal stand-in for Source expected by the truncate service."""

    def __init__(self, data_type: DataType):
        self.data_type = data_type


# ---------------------------------------------------------------------------
# Test setup helpers --------------------------------------------------------

def create_mock_s3_credential():
    """Create a mock S3 credential for testing."""
    return S3Credential(
        credential_type=CredentialType.S3,
        secrets=S3Secrets(
            secret="test-secret"
        ),
        resources=S3Resources(
            id="test-id"
        )
    )


def create_mock_s3_source(bucket: str, prefix: str, data_type: DataType = DataType.PDF):
    """Create a mock S3 source for testing."""
    return S3Source(
        storage_type=StorageType.S3,
        data_type=data_type,
        reference=S3Reference(
            bucket=bucket,
            prefix=prefix,
            region="us-east-1"
        ),
        credential=create_mock_s3_credential()
    )


# ---------------------------------------------------------------------------
# Tests ----------------------------------------------------------------------

def test_paginate_pdf_1000_pages():
    """
    Test paginate_pdf with the 1000-page test PDF.
    
    This test:
    1. Loads the 1000-page test PDF from assets
    2. Mocks all storage operations (download_file, head_object, upload_page)
    3. Verifies that 1000 pages are processed and uploaded
    4. Checks the returned PaginationResult
    """
    # Load the test PDF file
    test_pdf_path = Path(__file__).parent / "assets" / "1000_page_test.pdf"
    assert test_pdf_path.exists(), f"Test PDF not found at {test_pdf_path}"
    
    with open(test_pdf_path, "rb") as f:
        pdf_content = f.read()
    
    # Verify the PDF has 1000 pages using PyMuPDF
    pdf_doc = fitz.open(stream=pdf_content)
    assert pdf_doc.page_count == 1000, f"Expected 1000 pages, got {pdf_doc.page_count}"
    pdf_doc.close()
    
    # Create mock sources
    input_source = create_mock_s3_source("input-bucket", "input/test.pdf")
    output_source = create_mock_s3_source("output-bucket", "output/paginated")
    
    # Create the paginate request
    request = PaginateRequest(
        input=input_source,
        output=output_source
    )
    
    # Mock storage functions
    with patch('src.utils.pdf.paginate.download_file') as mock_download, \
         patch('src.utils.pdf.paginate.head_object') as mock_head_object, \
         patch('src.utils.pdf.paginate.upload_page') as mock_upload_page:
        
        # Configure mocks
        mock_download.return_value = pdf_content
        mock_head_object.return_value = False  # No existing pages
        mock_upload_page.return_value = "done"
        
        # Call the function
        result = paginate_pdf(request)
        
        # Verify the result
        assert isinstance(result, PaginationResult)
        assert result.total_pages == 1000
        assert "Success: 1000 pages paginated" in result.message
        
        # Verify mock calls
        mock_download.assert_called_once_with(input_source)
        
        # Verify head_object was called for each page to check if it already exists
        assert mock_head_object.call_count == 1000
        
        # Verify upload_page was called for each page
        assert mock_upload_page.call_count == 1000
        
        # Verify upload_page was called with correct arguments for first and last pages
        upload_calls = mock_upload_page.call_args_list
        
        # Check first page upload call
        first_call_args = upload_calls[0][0]
        assert "page_1_" in first_call_args[1]  # temp file path contains page number
        assert first_call_args[1].endswith(".pdf")  # temp file path ends with .pdf
        assert first_call_args[2] == 1  # page number
        
        # Check last page upload call  
        last_call_args = upload_calls[-1][0]
        assert "page_1000_" in last_call_args[1]  # temp file path contains page number
        assert last_call_args[1].endswith(".pdf")  # temp file path ends with .pdf
        assert last_call_args[2] == 1000  # page number


def test_paginate_pdf_with_existing_pages_error():
    """
    Test that paginate_pdf raises an error when pages already exist in output location.
    """
    # Load the test PDF file
    test_pdf_path = Path(__file__).parent / "assets" / "1000_page_test.pdf"
    with open(test_pdf_path, "rb") as f:
        pdf_content = f.read()
    
    # Create mock sources
    input_source = create_mock_s3_source("input-bucket", "input/test.pdf")
    output_source = create_mock_s3_source("output-bucket", "output/paginated")
    
    # Create the paginate request
    request = PaginateRequest(
        input=input_source,
        output=output_source
    )
    
    # Mock storage functions
    with patch('src.utils.pdf.paginate.download_file') as mock_download, \
         patch('src.utils.pdf.paginate.head_object') as mock_head_object:
        
        # Configure mocks - first page already exists
        mock_download.return_value = pdf_content
        mock_head_object.return_value = True  # Page 1 already exists
        
        # Call the function and expect an error
        with pytest.raises(Exception) as exc_info:
            paginate_pdf(request)
        
        assert "Page 1 already exists" in str(exc_info.value)
        assert "Please choose a different output location" in str(exc_info.value)


def test_paginate_pdf_with_provided_pdf_content():
    """
    Test paginate_pdf when PDF content is provided directly (bypassing download).
    """
    # Load the test PDF file
    test_pdf_path = Path(__file__).parent / "assets" / "1000_page_test.pdf"
    with open(test_pdf_path, "rb") as f:
        pdf_content = f.read()
    
    # Create mock sources
    input_source = create_mock_s3_source("input-bucket", "input/test.pdf")
    output_source = create_mock_s3_source("output-bucket", "output/paginated")
    
    # Create the paginate request
    request = PaginateRequest(
        input=input_source,
        output=output_source
    )
    
    # Mock storage functions
    with patch('src.utils.pdf.paginate.download_file') as mock_download, \
         patch('src.utils.pdf.paginate.head_object') as mock_head_object, \
         patch('src.utils.pdf.paginate.upload_page') as mock_upload_page:
        
        # Configure mocks
        mock_head_object.return_value = False  # No existing pages
        mock_upload_page.return_value = "done"
        
        # Call the function with pdf_content provided
        result = paginate_pdf(request, pdf_content=pdf_content)
        
        # Verify the result
        assert isinstance(result, PaginationResult)
        assert result.total_pages == 1000
        assert "Success: 1000 pages paginated" in result.message
        
        # Verify download was NOT called since pdf_content was provided
        mock_download.assert_not_called()
        
        # Verify other mocks were called as expected
        assert mock_head_object.call_count == 1000
        assert mock_upload_page.call_count == 1000


def test_paginate_pdf_empty_pdf_error():
    """
    Test that paginate_pdf raises an error for an empty PDF.
    """
    # Create an invalid PDF content (empty bytes)
    empty_pdf_content = b""
    
    # Create mock sources
    input_source = create_mock_s3_source("input-bucket", "input/empty.pdf")
    output_source = create_mock_s3_source("output-bucket", "output/paginated")
    
    # Create the paginate request
    request = PaginateRequest(
        input=input_source,
        output=output_source
    )
    
    # Call the function with empty PDF content and expect an error
    with pytest.raises(Exception) as exc_info:
        paginate_pdf(request, pdf_content=empty_pdf_content)
    
    # The error could be about invalid PDF format or no pages
    error_msg = str(exc_info.value)
    assert any(phrase in error_msg.lower() for phrase in ["no pages", "invalid", "pdf", "empty"]), f"Unexpected error: {error_msg}"