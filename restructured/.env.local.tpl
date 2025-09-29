PYTHONPATH=/app/venv/lib/python3.11/site-packages

AZURE_URL=https://intlabs-dev-lang.cognitiveservices.azure.com/
AZURE_KEY="op://Shared Dev/Azure AI/credential"

SENTRY_DSN=op://Shared Dev/Dev Sentry/restructured_dsn
SENTRY_ENVIRONMENT="localhost (${USER})"

LOG_LEVEL=WARNING
ENTITY_RECOGNITION_CLOUD="azure" # azure, google, cohere

# Google Drive
GOOGLE_ID="op://Shared Dev/Google/google_id"
GOOGLE_DEVELOPER_KEY="op://Shared Dev/Google/google_developer_key"
GOOGLE_SECRET="op://Shared Dev/Google/google_secret"
GOOGLE_APPLICATION_CREDENTIALS="/app/.gcloud/creds.json"

# One Drive
MICROSOFT_ID="op://Shared Dev/Microsoft/microsoft_id"
MICROSOFT_TENANT="op://Shared Dev/Microsoft/microsoft_tenant"
MICROSOFT_REDIRECT="op://Shared Dev/Microsoft/microsoft_redirect"
MICROSOFT_SECRET="op://Shared Dev/Microsoft/microsoft_secret"

GOTENBERG_URL="http://gotenberg:3000/forms/libreoffice/convert"