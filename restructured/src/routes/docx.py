import io
import logging
import os

import requests
from fastapi import APIRouter
from src.models.network import (TransformRequest, TransformResult,
                                PaginateRequest)
from src.models.source import DataType
from src.utils.pdf.paginate import paginate_pdf
from src.utils.pdf.transform import transform_pdf
from src.utils.storage.storage_proxy import download_file
from src.utils.required_environment_variables import get_env_var_string

logger = logging.getLogger(__name__)

router = APIRouter()


# Returns the bytes from the pdf file
def convert_docx_to_pdf(request: PaginateRequest) -> bytes:
    # Convert the docx to a pdf
    # pull the source from request.input
    content = download_file(request.input)
    
    # If the source is already a pdf, return the content
    if (request.input.data_type == DataType.PDF):
        return content
        

    # Endpoint for the LibreOffice convert route in Gotenberg.
    url = get_env_var_string("GOTENBERG_URL")

    # Gotenberg expects multipart form-data with the key "files".
    files = {
        "files": (
            "document.docx",
            io.BytesIO(content),
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )
    }

    resp = requests.post(url, files=files, timeout=60)
    try:
        resp.raise_for_status()
    except Exception as exc:
        # Log response body for easier debugging.
        logger.error(
            "Gotenberg conversion failed: %s – Response body: %s",
            exc,
            resp.text[:500],
        )
        raise

    return resp.content


@router.post("/docx/paginate")
async def paginate(request: PaginateRequest):
    # Convert the docx to a pdf
    pdf_content = convert_docx_to_pdf(request)
    
    # After converting the docx to a pdf, paginate the pdf
    return paginate_pdf(request, pdf_content)


@router.post("/docx/transform", response_model=TransformResult)
async def transform(
    request: TransformRequest
) -> TransformResult:
    """Transform a DOCX file by converting to PDF and applying rules."""
    # Convert the docx to a pdf
    pdf_content = convert_docx_to_pdf(request)
    
    # After converting the docx to a pdf, transform the pdf
    return transform_pdf(request, pdf_content)
