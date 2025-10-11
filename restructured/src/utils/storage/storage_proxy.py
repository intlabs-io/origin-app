from typing import List

from src.models.source import Source, StorageType

from .google_drive import download_file as download_file_from_google_drive
from .google_drive import upload_file as upload_file_to_google_drive
from .microsoft_one_drive import \
    download_file as download_file_from_microsoft_onedrive
from .microsoft_one_drive import \
    upload_file as upload_file_to_microsoft_onedrive
from .s3 import download_file as download_file_from_s3
from .s3 import download_page as download_page_s3
from .s3 import head_object as head_object_s3
from .s3 import list_pages as list_pages_s3
from .s3 import upload_bytes as upload_bytes_to_s3
from .s3 import upload_file as upload_file_to_s3
from .s3 import upload_page as upload_page_s3


def download_file(source: Source) -> bytes:
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return download_file_from_s3(source)
    elif source.storage_type is StorageType.GOOGLEDRIVE:
        return download_file_from_google_drive(source)
    elif source.storage_type is StorageType.ONEDRIVE:
        return download_file_from_microsoft_onedrive(source)
    else:
        raise Exception("Unsupported storage type in Storage Module")


def upload_file(source: Source, file_path: str):
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return upload_file_to_s3(source, file_path)
    elif source.storage_type is StorageType.GOOGLEDRIVE:
        return upload_file_to_google_drive(source, file_path)
    elif source.storage_type is StorageType.ONEDRIVE:
        return upload_file_to_microsoft_onedrive(source, file_path)
    else:
        raise Exception("Unsupported storage type in Storage Module")


def upload_bytes(source: Source, data: bytes):
    """
    Upload bytes directly to storage without creating a temporary file.
    Currently only supports S3/FILE storage.
    """
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return upload_bytes_to_s3(source, data)
    elif source.storage_type is StorageType.GOOGLEDRIVE:
        raise Exception("upload_bytes not implemented for GOOGLEDRIVE yet")
    elif source.storage_type is StorageType.ONEDRIVE:
        raise Exception("upload_bytes not implemented for ONEDRIVE yet")
    else:
        raise Exception("Unsupported storage type in Storage Module")


def head_object(source: Source) -> bool:
    """
    Check if an object exists in storage.
    Currently only supports S3/FILE storage.
    """
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return head_object_s3(source)
    else:
        raise Exception("head_object only supports S3/FILE storage type")


def upload_page(source: Source, file_path: str, page_number: int):
    """
    Upload an individual page to storage with path structure /pages/{pageNumber}.pdf.
    Currently only supports S3/FILE storage.
    """
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return upload_page_s3(source, file_path, page_number)
    else:
        raise Exception("upload_page only supports S3/FILE storage type")


def download_page(source: Source, page_number: int) -> bytes:
    """
    Download an individual page from storage.
    Currently only supports S3/FILE storage.
    """
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return download_page_s3(source, page_number)
    else:
        raise Exception("download_page only supports S3/FILE storage type")


def list_pages(source: Source) -> List[int]:
    """
    List all available pages in storage.
    Currently only supports S3/FILE storage.
    """
    if source.storage_type is StorageType.S3 or source.storage_type is StorageType.FILE:
        return list_pages_s3(source)
    else:
        raise Exception("list_pages only supports S3/FILE storage type")
