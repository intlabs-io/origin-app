#!/usr/bin/env python3
import logging
from urllib.parse import urlparse

import sentry_sdk
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from src.errors import app_error_handler, http422_error_handler
from src.routes.docx import router as docx_router
from src.routes.pdf import router as pdf_router
from src.routes.pptx import router as pptx_router
from src.utils.required_environment_variables import (get_env_var_string,
                                                      write_required_env_vars)


def filter_transactions(event, hint):
    url_string = event["request"]["url"]
    parsed_url = urlparse(url_string)

    if parsed_url.path == "/docs" or parsed_url.path == "/healthz/ready":
        return None

    return event


LOG_LEVEL = get_env_var_string("LOG_LEVEL", "WARNING")
SENTRY_DSN = get_env_var_string("SENTRY_DSN")
SENTRY_ENVIRONMENT = get_env_var_string("SENTRY_ENVIRONMENT")

logging.basicConfig(level=LOG_LEVEL)
sentry_sdk.init(
    dsn=SENTRY_DSN,
    environment=SENTRY_ENVIRONMENT,
    enable_tracing=True,
    before_send_transaction=filter_transactions,
)
app = FastAPI()

@app.get("/restructured-api/pdf/healthz/ready")
async def ready():
    return {"status": "ok"}


@app.get("/restructured-api/healthz/exception")
async def raise_exception():
    raise Exception("This is a test exception")


app.include_router(docx_router, prefix="/restructured-api")
app.include_router(pdf_router, prefix="/restructured-api")
app.include_router(pptx_router, prefix="/restructured-api")
app.add_exception_handler(ValidationError, http422_error_handler)
app.add_exception_handler(RequestValidationError, http422_error_handler)
app.add_exception_handler(Exception, app_error_handler)

write_required_env_vars()