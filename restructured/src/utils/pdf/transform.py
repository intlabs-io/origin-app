import io
import logging

from src.models.network import TransformRequest, TransformResult
from src.utils.pdf.redactor import Redactor

logger = logging.getLogger(__name__)

def transform_pdf(request: TransformRequest, content: bytes) -> TransformResult:
    """
    Transforms the PDF file based on the rules provided and uploads to S3.

    Parameters
    ----------
    request : TransformRequest
        Contains input source, transformation rules, required output destination,
        optional webhook, and optional display configuration.
    content : bytes
        Raw bytes of the source PDF file.

    Returns
    -------
    TransformResult
        Result containing success message and S3 output reference.
    """
    # Extract page number for single page mode if specified
    page_number = None
    if request.meta and request.meta.page_number:
        page_number = request.meta.page_number
    
    redactor = Redactor(request, content, one_based_page_number=page_number)
    redactor.execute()  # execute and upload to file via redactor
    
    # Return S3 reference result (output is now always required)
    return TransformResult(
        message="Transform completed successfully",
        output_reference=request.output
    )
