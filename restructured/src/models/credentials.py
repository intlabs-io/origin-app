import enum
from typing import Any, Optional

from pydantic import Field

from .base import BaseSchema


# for some reasons S3 and AWS are used interchangeably.
class CredentialType(enum.Enum):
    S3 = "S3"
    GOOGLEDRIVE = "GOOGLEDRIVE"
    AWS = "AWS"
    ONEDRIVE = "ONEDRIVE"


class S3Secrets(BaseSchema):
    secret: str = Field(..., alias="secret")


class S3Resources(BaseSchema):
    id: str = Field(..., alias="id")


class S3Credential(BaseSchema):
    credential_type: Optional[CredentialType] = Field(..., alias="credentialType")
    secrets: S3Secrets = Field(..., alias="secrets")
    resources: S3Resources = Field(..., alias="resources")


class GoogleDriveCredentialSecrets(BaseSchema):
    access_token: str = Field(..., alias="accessToken")
    refresh_token: str = Field(..., alias="refreshToken")

class GoogleDriveCredentialResources(BaseSchema):
    expires_at: int = Field(..., alias="expiresAt")

class OneDriveCredentialSecrets(BaseSchema):
    access_token: str = Field(..., alias="accessToken")
    refresh_token: str = Field(..., alias="refreshToken")

class OneDriveCredentialResources(BaseSchema):
    expires_at: Any = Field(..., alias="expiresAt")
    
class GoogleDriveCredential(BaseSchema):
    credential_type: CredentialType = Field(..., alias="credentialType")
    auth_type: str | None = Field(None, alias="authType")  # str or
    name: str = Field(..., alias="name")
    description: str | None = Field(None, alias="description")
    id: int = Field(..., alias="id")
    meta: Any = Field(..., alias="meta")
    owner: str = Field(..., alias="owner")
    secrets: GoogleDriveCredentialSecrets = Field(..., alias="secrets")
    resources: GoogleDriveCredentialResources = Field(..., alias="resources")
    uuid: str = Field(..., alias="uuid")

class OneDriveCredential(BaseSchema):
    credential_type: CredentialType = Field(..., alias="credentialType")
    auth_type: Any = Field(..., alias="authType")  # str or
    name: str = Field(..., alias="name")
    description: str = Field(..., alias="description")
    id: int = Field(..., alias="id")
    meta: Any = Field(..., alias="meta")
    owner: str = Field(..., alias="owner")
    secrets: OneDriveCredentialSecrets = Field(..., alias="secrets")
    resources: OneDriveCredentialResources = Field(..., alias="resources")
    uuid: str = Field(..., alias="uuid")

