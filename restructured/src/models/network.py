from enum import Enum
from typing import List, Optional, Union

from pydantic import Field

from .base import BaseSchema
from .source import Source
from .transform_config import Rule


class TransformResponse(BaseSchema):
    pass


class TransformWebhookPayload(BaseSchema):
    s3_key: str = Field(..., alias="s3Key")
    region: str = Field(None, alias="region")
    s3_bucket: str = Field(..., alias="s3Bucket")
    msg: str = Field(..., alias="msg")
    source_id: str = Field(..., alias="sourceId")
    uuid: str = Field(..., alias="uuid")
    user_id: str = Field(..., alias="userId")

class WebhookStatus(str, Enum):
    SUCCESS = "SUCCESS"
    ERROR = "ERROR"


class WebhookPayload(BaseSchema):
    msg: str = Field(..., alias="msg")
    s3_bucket: str = Field(..., alias="s3Bucket")
    s3_key: str = Field(..., alias="s3Key")
    user_id: str = Field(..., alias="userId")
    uuid: str = Field(..., alias="uuid")
    browser_tab_id: Optional[str] = Field(None, alias="browserTabID")
    source_id: str = Field(..., alias="sourceId")
    status: WebhookStatus = Field(..., alias="status")


class Webhook(BaseSchema):
    url: str = Field(..., alias="url")
    payload: WebhookPayload = Field(..., alias="payload")
    response_token: str = Field(..., alias="responseToken")

class Meta(BaseSchema):
    """
    Configuration for displaying PDF content, including optional page number for single page mode.
    """
    page_number: Optional[int] = Field(None, alias="pageNumber")


class TransformRequest(BaseSchema):
    input: Source = Field(..., alias="input")
    rules: Union[List[Rule]] = Field(..., alias="rules")
    output: Source = Field(..., alias="output")
    meta: Optional[Meta] = Field(None, alias="meta")

    def __hash__(self):
        return hash((self.input, self.output))


class PaginateRequest(BaseSchema):
    """
    Request model for PDF pagination that separates a PDF into individual pages.
    Similar to TruncateRequest but without pageRange field.
    """
    input: Source = Field(..., alias="input")
    output: Source = Field(..., alias="output")


class PaginationResult(BaseSchema):
    """
    Result model for pagination operations.
    """
    message: str = Field(..., alias="message")
    total_pages: int = Field(..., alias="totalPages")


class TransformResult(BaseSchema):
    """
    Result model for transform operations that return S3 references instead of streaming.
    """
    message: str = Field(..., alias="message")
    output_reference: Source = Field(..., alias="outputReference")
