import logging
import os
import tempfile

import fitz
from fastapi import HTTPException
from src.models.network import PaginateRequest, PaginationResult

from ..storage.storage_proxy import download_file, head_object, upload_page

logger = logging.getLogger(__name__)

def paginate_pdf(request: PaginateRequest, pdf_content: bytes | None = None) -> PaginationResult:
    """
    Separates a PDF into individual pages and uploads them to S3.

    The function:
    1. Downloads the source PDF from S3 input
    2. Opens the PDF and extracts each page as a separate PDF
    3. Uploads each page to S3 output folder with /pages/{pageNumber}.pdf structure
    4. Returns PaginationResult with success message and total page count

    Parameters
    ----------
    request : PaginateRequest
        Contains the input and output sources for pagination.

    Returns
    -------
    PaginationResult
        Result with message and total page count.
    """
    # --- Download source PDF from S3 input -----------------------------
    logger.info(f"Downloading PDF from input source")
    if pdf_content is None:
        pdf_content = download_file(request.input)
    
    # --- Open source PDF -----------------------------------------------
    pdf = fitz.open(stream=pdf_content)
    page_count = pdf.page_count
    
    if page_count == 0:
        raise HTTPException(status_code=400, detail="PDF has no pages")
    
    if page_count > 10000:  # Reasonable limit to prevent excessive processing
        raise HTTPException(
            status_code=400, 
            detail=f"PDF has too many pages ({page_count}). Maximum supported is 10,000 pages."
        )
    
    logger.info(f"Processing PDF with {page_count} pages")
    
    # --- Check if pages already exist in output ------------------------
    # This is part of error handling requirement 5.1
    for page_num in range(1, page_count + 1):
        # Create a temporary source to check if page exists
        page_source = type(request.output)(
            storage_type=request.output.storage_type,
            data_type=request.output.data_type,
            reference=type(request.output.reference)(
                bucket=request.output.reference.bucket,
                prefix=f"{request.output.reference.prefix.rstrip('/')}/pages/{page_num}.pdf",
                region=request.output.reference.region
            ),
            credential=request.output.credential
        )
        
        if head_object(page_source):
            raise HTTPException(
                status_code=409, 
                detail=f"Page {page_num} already exists in output location. "
                        f"Please choose a different output location or remove existing files."
            )
    
    # --- Extract and upload each page ----------------------------------
    uploaded_pages = 0
    
    for page_num in range(page_count):
        # Convert 0-indexed to 1-indexed for display
        display_page_num = page_num + 1
        
        try:
            # Create a new PDF document with just this page
            single_page_pdf = fitz.open()
            single_page_pdf.insert_pdf(pdf, from_page=page_num, to_page=page_num)
            
            # Save the single page to a temporary file
            _, tmp_path = tempfile.mkstemp(prefix=f"page_{display_page_num}_", suffix=".pdf")
            
            try:
                # Scrub and save the single page PDF
                single_page_pdf.scrub()
            except RuntimeError as err:
                logger.warning(f"scrub() failed for page {display_page_num} - proceeding anyway: {err}")
            
            # Save with garbage collection and compression
            single_page_pdf.save(tmp_path, garbage=4, deflate=True)
            single_page_pdf.close()
            
            # Upload the page to S3
            upload_page(request.output, tmp_path, display_page_num)
            uploaded_pages += 1
            
            logger.info(f"Successfully uploaded page {display_page_num}")
            
            # Clean up temporary file
            os.unlink(tmp_path)
            
        except Exception as e:
            logger.error(f"Failed to process page {display_page_num}: {e}")
            # Clean up temporary file if it exists
            if 'tmp_path' in locals() and os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise HTTPException(
                status_code=500, 
                detail=f"Failed to process page {display_page_num}: {str(e)}"
            ) from e
    
    # --- Clean up -------------------------------------------------------
    pdf.close()
    
    # --- Return result --------------------------------------------------
    success_message = f"Success: {uploaded_pages} pages paginated"
    logger.info(success_message)
    
    return PaginationResult(
        message=success_message,
        total_pages=uploaded_pages
    )
    