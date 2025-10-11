S3_ACCESS_KEY_ID="op://Shared Dev/AWS IAM mike-s3/access_key"
S3_SECRET_ACCESS_KEY="op://Shared Dev/AWS IAM mike-s3/credential"
S3_BUCKET="intlabs-origin-dev"
S3_GLOBAL_PREFIX=$USER
S3_REGION="us-east-1"
GIN_MODE="debug"

GOOGLE_ID="op://Shared Dev/Google/google_id"
GOOGLE_SECRET="op://Shared Dev/Google/google_secret"
GOOGLE_REDIRECT_URI="http://localhost/api/credentials/drive/callback"

# Sentry
SENTRY_DSN="op://Shared Dev/Dev Sentry/xlsx-processor_dsn"
SENTRY_ENVIRONMENT="localhost ($USER)"
SENTRY_ENABLE_TRACING="true"
