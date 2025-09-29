import io
import os
import requests
import logging

from msal import ConfidentialClientApplication, PublicClientApplication
from dotenv import load_dotenv

from src.utils.required_environment_variables import get_env_var_string
from src.models.source import DataType, Source

if os.path.exists(".env.local"):
    load_dotenv(".env.local")

CLIENT_ID = get_env_var_string("MICROSOFT_ID")
CLIENT_SECRET = get_env_var_string("MICROSOFT_SECRET")
TENANT_ID = get_env_var_string("MICROSOFT_TENANT")

logger = logging.getLogger(__name__)

def get_one_drive_credentials():
    authority = f"https://login.microsoftonline.com/{TENANT_ID}"
    app = ConfidentialClientApplication(
        CLIENT_ID,
        authority=authority,
        client_credential=CLIENT_SECRET,
    )
    scopes = [
        "https://graph.microsoft.com/files.readwrite.all",
        "https://graph.microsoft.com/user.read",
        "offline_access"
    ]
    token_response = app.acquire_token_for_client(scopes=scopes)
    if "access_token" in token_response:
        return token_response["access_token"]
    else:
        raise Exception("Could not obtain access token")

def download_file(input: Source) -> bytes:
    try:
        access_token = input.credential.secrets.access_token
        if not access_token:
            access_token = get_one_drive_credentials()
        
        headers = {
            "Authorization": f"Bearer {access_token}"
        }
        
        # Get the download URL for the file
        item_id = input.reference.id
        response = requests.get(
            f"https://graph.microsoft.com/v1.0/me/drive/items/{item_id}",
            headers=headers
        )
        response.raise_for_status()
        file_info = response.json()
        
        download_url = file_info["@microsoft.graph.downloadUrl"]
        
        # Download the file content
        response = requests.get(download_url, headers=headers)
        response.raise_for_status()
        
        return response.content
    except Exception as e:
        logger.error(f"Error downloading file: {str(e)}")
        raise e

def map_type_to_one_drive_downloadable(data_type: str) -> str:
    if data_type == DataType.PDF:
        return "application/pdf"
    if data_type == DataType.DOCX:
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    if data_type == DataType.PPTX:
        return (
            "application/vnd.openxmlformats-officedocument.presentationml.presentation"
        )
    raise Exception("Unsupported data type in this processor")

def upload_file(source: Source, file_path: str):
    raise Exception(
        "Output ONEDRIVE Not implemented yet, for now we are using S3 only to store preview/snapshots"
    )
