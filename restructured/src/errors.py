import pprint
from typing import Any, Union

import requests
import sentry_sdk
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from starlette.responses import JSONResponse
from starlette.status import (HTTP_422_UNPROCESSABLE_ENTITY,
                              HTTP_500_INTERNAL_SERVER_ERROR)


async def http422_error_handler(
    request, exc: Union[RequestValidationError, ValidationError]
) -> JSONResponse:
    """
    Simple error handler that returns the first missing field from pydantic validation.
    """
    if isinstance(exc, RequestValidationError):
        errors = exc.errors()
    elif isinstance(exc, ValidationError):
        errors = exc.errors()
    else:
        errors = []

    pprint.pprint(f"HTTP422 error handler caught: {str(exc)}")

    # Find the first missing field
    for error in errors:
        if error.get("type") == "missing":
            location = error.get("loc", [])
            field_path = " -> ".join(str(loc) for loc in location) if location else "unknown_field"
            
            error_message = f"Required field '{field_path}' is missing"
            
            sentry_sdk.capture_exception(exc)
            return JSONResponse(
                {"message": error_message}, 
                status_code=HTTP_422_UNPROCESSABLE_ENTITY
            )
    
    # If no missing fields found, return generic validation error
    error_message = "Validation error occurred"
    if errors:
        first_error = errors[0]
        location = first_error.get("loc", [])
        field_path = " -> ".join(str(loc) for loc in location) if location else "unknown_field"
        error_msg = first_error.get("msg", "Unknown validation error")
        error_message = f"Validation error for field '{field_path}': {error_msg}"
    
    sentry_sdk.capture_exception(exc)
    return JSONResponse(
        {"message": error_message}, 
        status_code=HTTP_422_UNPROCESSABLE_ENTITY
    )

# Global error handler for all exceptions
async def app_error_handler(request, exc: Exception) -> JSONResponse:
    pprint.pprint(f"App error handler caught: {str(exc)}")
    payload = {"message": str(exc)}
    sentry_sdk.capture_exception(exc)
    if request.webhook and request.webhook.url:
        payload = request.webhook.payload.dict(by_alias=True)
        payload["msg"] = f"Error processing request: {str(exc)}"
        payload["status"] = "ERROR"
        response = requests.post(
            url=request.webhook.url,
            json=payload,
            headers={"Authorization": f"Bearer {request.webhook.response_token}"},
        )
        if not response.ok:
            return JSONResponse(
                status_code=response.status_code, content=payload
            )
    else:
        return JSONResponse(status_code=HTTP_500_INTERNAL_SERVER_ERROR, content=payload)
