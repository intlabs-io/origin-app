# Add the restructured package root to PYTHON path for test imports.
from __future__ import annotations

import os
import sys
import types
from pathlib import Path

# The directory one level above this conftest.py is the package root (restructured/)
PROJECT_ROOT = Path(__file__).resolve().parents[1]

# Ensure the project root is on sys.path so that `import models.*` finds
# restructured/models rather than failing with ModuleNotFoundError.
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

# ---------------------------------------------------------------------------
# Ensure required environment variables exist so that modules importing
# ``utils.required_environment_variables`` don't fail at import-time.  It's
# fine to use dummy placeholders – they are *never* used during tests because
# the network and cloud interactions are stubbed/mocked out.
# ---------------------------------------------------------------------------
# Google Drive client credentials
os.environ.setdefault("GOOGLE_ID", "dummy-google-id")
os.environ.setdefault("GOOGLE_SECRET", "dummy-google-secret")
# Microsoft OneDrive dummy creds
os.environ.setdefault("MICROSOFT_ID", "dummy-ms-id")
os.environ.setdefault("MICROSOFT_SECRET", "dummy-ms-secret")
os.environ.setdefault("MICROSOFT_TENANT", "dummy-ms-tenant")

# URL for the Gotenberg conversion service.  In tests we stub the call, so the
# actual value is irrelevant – it just needs to be non-empty so that
# ``os.getenv('GOTENBERG_URL')`` returns something truthy.
os.environ.setdefault("GOTENBERG_URL", "http://localhost:3000/gotenberg")

# ---------------------------------------------------------------------------
# Provide stub modules for optional third-party SDKs that are *not* required
# during unit testing.  Import errors from these libraries would otherwise
# break module import at collection-time.
# ---------------------------------------------------------------------------

_stub_modules = {
    "msal": ["ConfidentialClientApplication", "PublicClientApplication"],
    "boto3": [],  # Used by the S3 helper – not needed in unit tests.
    "botocore.exceptions": ["ClientError"],
    "googleapiclient.discovery": ["build"],
    "googleapiclient.errors": ["HttpError"],
    "googleapiclient.http": ["MediaIoBaseDownload"],
    "google.auth.transport.requests": ["Request"],
    "google.oauth2.credentials": ["Credentials"],
}

for _mod_name, _attrs in _stub_modules.items():
    if _mod_name not in sys.modules:
        _mod = types.ModuleType(_mod_name)
        for _attr in _attrs:
            setattr(_mod, _attr, object())
        sys.modules[_mod_name] = _mod
