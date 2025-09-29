import logging

from fastapi import APIRouter
from src.models.network import (PaginateRequest, PaginationResult,
                                TransformRequest, TransformResult,
                                )
from src.utils.pdf.paginate import paginate_pdf
from src.utils.pdf.transform import transform_pdf
from src.utils.storage.storage_proxy import download_file

logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/pdf/paginate", response_model=PaginationResult)
async def paginate(
    request: PaginateRequest
) -> PaginationResult:
    """
    Separate a PDF into individual pages and upload them to S3.
    
    Each page will be uploaded to the output location with the structure:
    /pages/{pageNumber}.pdf
    """
    return paginate_pdf(request)

@router.post("/pdf/transform", response_model=TransformResult)
async def transform(
    request: TransformRequest
) -> TransformResult:
    """
    Transform a PDF file based on the provided rules and upload to S3.
    
    Supports single page mode when meta.pageNumber is specified.
    """
    # Get the PDF content
    pdf_content = download_file(request.input)
    
    # Transform the PDF
    return transform_pdf(request, pdf_content)
