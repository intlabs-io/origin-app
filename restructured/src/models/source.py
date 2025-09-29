import enum
from typing import Union

from pydantic import Field

from .base import BaseSchema
from .credentials import (GoogleDriveCredential, OneDriveCredential,
                          S3Credential)


class DataType(enum.Enum):
    PDF = "PDF"
    DOCX = "DOCX"
    PPTX = "PPTX"



class StorageType(enum.Enum):
    S3 = "S3"
    FILE = "FILE"
    GOOGLEDRIVE = "GOOGLEDRIVE"
    ONEDRIVE = "ONEDRIVE"


class GoogleDriveReference(BaseSchema):
    id: str = Field(..., alias="id")
    url: str = Field(..., alias="url")
    name: str = Field(..., alias="name")
    type_: str = Field(..., alias="type")
    icon_url: str = Field(..., alias="iconUrl")
    embed_url: str = Field(..., alias="embedUrl")
    mime_type: str = Field(..., alias="mimeType")
    service_id: str = Field(..., alias="serviceId")
    size_bytes: int = Field(..., alias="sizeBytes")
    description: str = Field(..., alias="description")
    last_edited_utc: int = Field(..., alias="lastEditedUtc")


class GoogleDriveSource(BaseSchema):
    storage_type: StorageType = Field(..., alias="storageType")
    data_type: DataType = Field(..., alias="dataType")
    reference: GoogleDriveReference = Field(..., alias="reference")
    credential: GoogleDriveCredential = Field(..., alias="credential")

    def __hash__(self):
        return hash(
            (
                self.storage_type,
                self.data_type,
                self.reference.url,
                self.credential.secrets.access_token,
                self.credential.resources.expires_at,
            )
        )

class OneDriveReference(BaseSchema):
    id: str = Field(..., alias="id")
    name: str = Field(..., alias="name")

class S3Reference(BaseSchema):
    bucket: str = Field(..., alias="bucket")
    prefix: str = Field(..., alias="prefix")
    region: str = Field(..., alias="region")
    
class OneDriveSource(BaseSchema):
    storage_type: StorageType = Field(..., alias="storageType")
    data_type: DataType = Field(..., alias="dataType")
    reference: OneDriveReference = Field(..., alias="reference")
    credential: OneDriveCredential = Field(..., alias="credential")

    def __hash__(self):
        return hash(
            (
                self.storage_type,
                self.data_type,
                self.reference.name,
                self.credential.secrets.access_token,
                self.credential.resources.expires_at,
            )
        )


class S3Source(BaseSchema):
    storage_type: StorageType = Field(..., alias="storageType")
    data_type: DataType = Field(..., alias="dataType")
    reference: S3Reference = Field(..., alias="reference")
    credential: S3Credential = Field(..., alias="credential")

    def __hash__(self):
        return hash(
            (
                self.storage_type,
                self.data_type,
                self.reference.prefix,
                self.reference.bucket,
                self.reference.region,
                self.credential.secrets.secret,
                self.credential.resources.id,
            )
        )


Source = Union[GoogleDriveSource, OneDriveSource, S3Source]
