import io
import os
import requests
import logging

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaIoBaseDownload

from dotenv import load_dotenv

from src.utils.required_environment_variables import get_env_var_string
from src.models.source import DataType, Source

if os.path.exists(".env.local"):
    load_dotenv(".env.local")


CLIENT_ID = get_env_var_string("GOOGLE_ID")
CLIENT_SECRET = get_env_var_string("GOOGLE_SECRET")

logger = logging.getLogger(__name__)

def download_file(input: Source) -> bytes:
    try:
        credentials = Credentials(
            refresh_token=input.credential.secrets.refresh_token,
            token=input.credential.secrets.access_token,
            token_uri="https://oauth2.googleapis.com/token",
            client_id=CLIENT_ID,
            client_secret=CLIENT_SECRET,
        )
        service = build("drive", "v3", credentials=credentials)

        # Download the file content
        request = service.files().get_media(fileId=input.reference.id)

        # Create a buffer to store the downloaded file
        buff = io.BytesIO()
        downloader = MediaIoBaseDownload(buff, request)

        done = False
        
        while not done:
            status, done = downloader.next_chunk()
            logger.debug(f"Download {int(status.progress() * 100)}%.")

        buff.seek(0)
        return buff.read()
    except HttpError as e:
        if "Only files with binary content can be downloaded" in e.__dict__.get(
            "reason"
        ):
            return export_and_download_file(input)
        raise e

def export_and_download_file(input: Source) -> bytes:
    try:
        credentials = Credentials(
            refresh_token=input.credential.secrets.refresh_token,
            token=input.credential.secrets.access_token,
            token_uri="https://oauth2.googleapis.com/token",
            client_id=CLIENT_ID,
            client_secret=CLIENT_SECRET
        )
        service = build("drive", "v3", credentials=credentials)
        mime_type = map_type_to_google_downloadable(input.data_type)
        request = service.files().export_media(fileId=input.reference.id, mimeType=mime_type)

        buff = io.BytesIO()
        downloader = MediaIoBaseDownload(buff, request)

        done = False
        while not done:
            status, done = downloader.next_chunk()
            logger.debug(f"Download {int(status.progress() * 100)}%.")

        buff.seek(0)
        return buff.read()
    except Exception as e:
        raise Exception(f"Error downloading file from Google Drive: {e}")

def map_type_to_google_downloadable(data_type: str) -> str:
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
        "Output GOOGLEDRIVE Not implemented yet, for now we are using S3 only to store preview/snapshots"
    )


