import logging
import os
from functools import lru_cache
from io import BytesIO
from typing import List

import boto3
from botocore.exceptions import ClientError
from src.models.source import Source

logger = logging.getLogger(__name__)


def _get_s3_client(source: Source):
    s3 = boto3.client(
        "s3",
        region_name=source.reference.region,
        aws_access_key_id=source.credential.resources.id,
        aws_secret_access_key=source.credential.secrets.secret, 
    )
    return s3


@lru_cache(maxsize=32)
def download_file(source: Source) -> bytes:
    try:
        client = _get_s3_client(source)
        obj = client.get_object(
            Bucket=source.reference.bucket,
            Key=source.reference.prefix,
        )

        buff = BytesIO()
        buff.write(obj["Body"].read())
        buff.seek(0)
        return buff.read()
    except ClientError as e:
        raise Exception(f"S3 client error downloading file: {e}")
    except Exception as e:
        raise Exception(f"Unexpected error downloading file from S3: {e}")


def upload_file(source: Source, file_path: str):
    s3 = _get_s3_client(source)

    # upload file to s3
    try:
        s3.upload_file(
            file_path,
            source.reference.bucket,
            source.reference.prefix,
            ExtraArgs={
                "ContentType": "application/pdf"
            }
        )
        return "done"
    except ClientError as e:
        if e.response["Error"]["Code"] == "404":
            logger.error("The object does not exist.")
        else:
            raise


def upload_bytes(source: Source, data: bytes):
    """
    Upload bytes directly to S3 without creating a temporary file.
    
    Parameters
    ----------
    source : Source
        The S3 destination source
    data : bytes
        The binary data to upload
        
    Returns
    -------
    str
        Success message
        
    Raises
    ------
    Exception
        If S3 operation fails
    """
    s3 = _get_s3_client(source)

    try:
        s3.put_object(
            Bucket=source.reference.bucket,
            Key=source.reference.prefix,
            Body=data,
            ContentType="application/pdf"
        )
        return "done"
    except ClientError as e:
        logger.error(f"S3 client error uploading bytes: {e}")
        raise Exception(f"S3 error uploading bytes: {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error uploading bytes to S3: {e}")
        raise Exception(f"Failed to upload bytes to S3: {str(e)}")


def head_object(source: Source) -> bool:
    """
    Check if an S3 object exists.
    
    Parameters
    ----------
    source : Source
        The S3 source to check for existence
        
    Returns
    -------
    bool
        True if the object exists, False otherwise
    """
    try:
        client = _get_s3_client(source)
        client.head_object(
            Bucket=source.reference.bucket,
            Key=source.reference.prefix
        )
        return True
    except ClientError as e:
        if e.response["Error"]["Code"] == "404":
            return False
        else:
            raise Exception(f"S3 client error checking object existence: {e}")
    except Exception as e:
        raise Exception(f"Unexpected error checking object existence: {e}")


def upload_page(source: Source, file_path: str, page_number: int):
    """
    Upload an individual page to S3 with path structure /pages/{pageNumber}.pdf
    
    Parameters
    ----------
    source : Source
        The S3 destination source (the output folder)
    file_path : str
        Local path to the page PDF file
    page_number : int
        The page number (1-indexed) for naming the file
        
    Returns
    -------
    str
        Success message
        
    Raises
    ------
    Exception
        If page number is invalid, file doesn't exist, or S3 operation fails
    """
    # Validate page number
    if page_number < 1:
        raise Exception(f"Invalid page number {page_number}: must be >= 1")
    
    # Validate file exists
    if not os.path.exists(file_path):
        raise Exception(f"File not found: {file_path}")
    
    s3 = _get_s3_client(source)
    
    # Create the page key with /pages/{pageNumber}.pdf structure
    base_prefix = source.reference.prefix.rstrip('/')
    page_key = f"{base_prefix}/pages/{page_number}.pdf"
    
    try:
        s3.upload_file(
            file_path,
            source.reference.bucket,
            page_key,
            ExtraArgs={
                "ContentType": "application/pdf"
            }
        )
        logger.info(f"Successfully uploaded page {page_number} to s3://{source.reference.bucket}/{page_key}")
        return "done"
    except ClientError as e:
        error_code = e.response.get("Error", {}).get("Code", "Unknown")
        logger.error(f"S3 ClientError uploading page {page_number}: {error_code} - {e}")
        raise Exception(f"S3 error uploading page {page_number}: {error_code} - {str(e)}")
    except FileNotFoundError:
        logger.error(f"File not found when uploading page {page_number}: {file_path}")
        raise Exception(f"File not found: {file_path}")
    except Exception as e:
        logger.error(f"Unexpected error uploading page {page_number}: {e}")
        raise Exception(f"Failed to upload page {page_number}: {str(e)}")


def download_page(source: Source, page_number: int) -> bytes:
    """
    Download an individual page from S3.
    
    Parameters
    ----------
    source : Source
        The S3 source containing the pages folder
    page_number : int
        The page number (1-indexed) to download
        
    Returns
    -------
    bytes
        The PDF page content
        
    Raises
    ------
    Exception
        If page number is invalid or page not found in S3
    """
    # Validate page number
    if page_number < 1:
        raise Exception(f"Invalid page number {page_number}: must be >= 1")
    
    try:
        client = _get_s3_client(source)
        
        # Create the page key with /pages/{pageNumber}.pdf structure
        base_prefix = source.reference.prefix.rstrip('/')
        page_key = f"{base_prefix}/pages/{page_number}.pdf"
        
        logger.info(f"Downloading page {page_number} from s3://{source.reference.bucket}/{page_key}")
        
        obj = client.get_object(
            Bucket=source.reference.bucket,
            Key=page_key,
        )

        buff = BytesIO()
        buff.write(obj["Body"].read())
        buff.seek(0)
        
        content = buff.read()
        logger.info(f"Successfully downloaded page {page_number} ({len(content)} bytes)")
        return content
        
    except ClientError as e:
        error_code = e.response.get("Error", {}).get("Code", "Unknown")
        if error_code == "NoSuchKey":
            logger.error(f"Page {page_number} not found at s3://{source.reference.bucket}/{page_key}")
            raise Exception(f"Page {page_number} not found")
        else:
            logger.error(f"S3 ClientError downloading page {page_number}: {error_code} - {e}")
            raise Exception(f"S3 error downloading page {page_number}: {error_code} - {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error downloading page {page_number}: {e}")
        raise Exception(f"Failed to download page {page_number}: {str(e)}")


def list_pages(source: Source) -> List[int]:
    """
    List all available pages in the S3 pages folder.
    
    Parameters
    ----------
    source : Source
        The S3 source containing the pages folder
        
    Returns
    -------
    List[int]
        List of available page numbers (1-indexed), sorted in ascending order
        
    Raises
    ------
    Exception
        If S3 operation fails
    """
    try:
        client = _get_s3_client(source)
        
        # Create the pages prefix
        base_prefix = source.reference.prefix.rstrip('/')
        pages_prefix = f"{base_prefix}/pages/"
        
        logger.info(f"Listing pages from s3://{source.reference.bucket}/{pages_prefix}")
        
        response = client.list_objects_v2(
            Bucket=source.reference.bucket,
            Prefix=pages_prefix,
        )
        
        page_numbers = []
        if 'Contents' in response:
            for obj in response['Contents']:
                key = obj['Key']
                # Extract page number from key like "path/pages/1.pdf"
                if key.endswith('.pdf') and '/pages/' in key:
                    filename = key.split('/')[-1]  # Get the filename (e.g., "1.pdf")
                    try:
                        page_num = int(filename.replace('.pdf', ''))
                        if page_num > 0:  # Only include valid positive page numbers
                            page_numbers.append(page_num)
                    except ValueError:
                        # Skip files that don't follow the expected naming pattern
                        logger.warning(f"Skipping file with unexpected naming pattern: {key}")
                        continue
        
        sorted_pages = sorted(page_numbers)
        logger.info(f"Found {len(sorted_pages)} pages: {sorted_pages}")
        return sorted_pages
        
    except ClientError as e:
        error_code = e.response.get("Error", {}).get("Code", "Unknown")
        logger.error(f"S3 ClientError listing pages: {error_code} - {e}")
        raise Exception(f"S3 error listing pages: {error_code} - {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error listing pages: {e}")
        raise Exception(f"Failed to list pages: {str(e)}")
