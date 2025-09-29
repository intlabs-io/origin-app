import pytest
from pydantic import ValidationError
from src.models.credentials import (CredentialType, S3Credential, S3Resources,
                                    S3Secrets)
# Core schema models to test
from src.models.network import (Meta, PaginateRequest, TransformRequest)
from src.models.source import DataType, S3Reference, S3Source, StorageType
from src.models.transform_config import ActionObject, ActionType, Rule

# ---------------------------------------------------------------------------
# Helper factories
# ---------------------------------------------------------------------------

def _make_s3_source() -> S3Source:
    """Return a minimal but valid S3 Source instance."""
    reference = S3Reference(bucket="my-bucket", prefix="docs/file.pdf", region="us-east-1")
    secrets = S3Secrets(secret="dummy-secret")
    resources = S3Resources(id="AKIAEXAMPLE")
    credential = S3Credential(
        credential_type=CredentialType.S3,
        secrets=secrets,
        resources=resources,
    )
    return S3Source(
        storage_type=StorageType.S3,
        data_type=DataType.PDF,
        reference=reference,
        credential=credential,
    )


def _make_rule(rule_id: str = "rule-1") -> Rule:
    """Return a simple EXCLUDE paragraphs rule."""
    return Rule(
        id=rule_id,
        action=ActionType.EXCLUDE,
        target=ActionObject.PARAGRAPHS,
        text="",
        pages=[]
    )


# ---------------------------------------------------------------------------
# TransformRequest tests
# ---------------------------------------------------------------------------

def test_transform_request_valid():
    source = _make_s3_source()
    rule = _make_rule()

    req = TransformRequest(input=source, rules=[rule], output=source)

    assert req.input == source
    assert req.rules[0].id == "rule-1"
    assert req.meta is None


def test_transform_request_with_meta():
    source = _make_s3_source()
    rule = _make_rule()
    meta = Meta(pageNumber=3)

    req = TransformRequest(input=source, rules=[rule], output=source, meta=meta)

    assert req.input == source
    assert req.rules[0].id == "rule-1"
    assert req.meta.page_number == 3


def test_transform_request_missing_input():
    source = _make_s3_source()
    rule = _make_rule()

    with pytest.raises(ValidationError):
        TransformRequest(rules=[rule], output=source)


def test_transform_request_invalid_rules():
    source = _make_s3_source()

    # Passing a list of plain strings instead of Rule objects should fail
    with pytest.raises(ValidationError):
        TransformRequest(input=source, rules=["not-a-rule"], output=source)


# ---------------------------------------------------------------------------
# PaginateRequest tests
# ---------------------------------------------------------------------------

def test_paginate_request_valid():
    source = _make_s3_source()

    req = PaginateRequest(input=source, output=source)

    assert req.input == source
    assert req.output == source


def test_paginate_request_missing_input():
    source = _make_s3_source()

    with pytest.raises(ValidationError):
        PaginateRequest(output=source)


def test_paginate_request_missing_output():
    source = _make_s3_source()

    with pytest.raises(ValidationError):
        PaginateRequest(input=source)

# ---------------------------------------------------------------------------
# Meta tests
# ---------------------------------------------------------------------------

def test_meta_valid():
    meta = Meta(pageNumber=3)
    assert meta.page_number == 3


def test_meta_no_page_number():
    meta = Meta()
    assert meta.page_number is None
