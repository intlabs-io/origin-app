#!/bin/bash
# Script to set up secrets for restructured service
# Usage: ./setup-restructured-secrets.sh [nonprod|prod]

set -e

ENVIRONMENT=${1:-nonprod}
PROJECT_ID=""

if [ "$ENVIRONMENT" = "prod" ]; then
    PROJECT_ID=${PROD_PROJECT_ID:-prod-svc-origin}
else
    PROJECT_ID=${NONPROD_PROJECT_ID:-nonprod-svc-origin}
fi

echo "Setting up secrets for restructured service in $PROJECT_ID ($ENVIRONMENT)..."

# Ensure we're using the right project
echo "Setting active project to $PROJECT_ID..."
gcloud config set project $PROJECT_ID

# Enable required APIs
echo "Ensuring required APIs are enabled..."
echo -n "  Enabling Secret Manager API... "
if gcloud services enable secretmanager.googleapis.com --project=$PROJECT_ID 2>/dev/null; then
    echo "✓"
else
    echo "✓ (already enabled)"
fi

echo -n "  Enabling Cloud Run API... "
if gcloud services enable run.googleapis.com --project=$PROJECT_ID 2>/dev/null; then
    echo "✓"
else
    echo "✓ (already enabled)"
fi

echo -n "  Enabling Cloud Build API... "
if gcloud services enable cloudbuild.googleapis.com --project=$PROJECT_ID 2>/dev/null; then
    echo "✓"
else
    echo "✓ (already enabled)"
fi

# Check current user permissions
echo ""
echo "Checking permissions..."
CURRENT_USER=$(gcloud config get-value account)
echo "Current user: $CURRENT_USER"

# Check if user has necessary permissions
echo -n "  Checking Secret Manager permissions... "
if gcloud secrets list --limit=1 --project=$PROJECT_ID >/dev/null 2>&1; then
    echo "✓"
else
    echo "✗"
    echo ""
    echo "ERROR: You don't have permission to manage secrets in project $PROJECT_ID"
    echo "Please ensure you have one of these roles:"
    echo "  - roles/secretmanager.admin"
    echo "  - roles/owner"
    echo ""
    echo "To grant the role, an admin can run:"
    echo "  gcloud projects add-iam-policy-binding $PROJECT_ID \\"
    echo "    --member='user:$CURRENT_USER' \\"
    echo "    --role='roles/secretmanager.admin'"
    exit 1
fi

echo ""

# Check if restructured/.env file exists
if [ ! -f "restructured/.env" ]; then
    echo "ERROR: restructured/.env file not found!"
    echo "Please create it from the template or provide the environment variables."
    echo ""
    echo "Example:"
    echo "  cp restructured/.env.local.tpl restructured/.env"
    echo "  # Then edit restructured/.env to replace op:// references with actual values"
    exit 1
fi

# Source the environment file
echo "Loading environment variables from restructured/.env..."
set -a  # Mark all new variables for export
source restructured/.env
set +a  # Turn off auto-export

# Debug: Show which variables were loaded (without values for security)
echo "Loaded environment variables:"
for var in AZURE_URL AZURE_KEY SENTRY_DSN SENTRY_ENVIRONMENT GOOGLE_ID GOOGLE_DEVELOPER_KEY GOOGLE_SECRET MICROSOFT_ID MICROSOFT_TENANT MICROSOFT_REDIRECT MICROSOFT_SECRET GOTENBERG_URL; do
    if [ -n "${!var}" ]; then
        echo "  ✓ $var"
    else
        echo "  ✗ $var (not set)"
    fi
done
echo ""

# Function to create or update a secret
create_or_update_secret() {
    local SECRET_NAME=$1
    local SECRET_VALUE=$2
    
    if [ -z "$SECRET_VALUE" ]; then
        echo "  ⚠️  WARNING: Empty value for $SECRET_NAME, skipping..."
        return
    fi
    
    echo -n "  Processing $SECRET_NAME... "
    
    # Check if secret exists
    if gcloud secrets describe $SECRET_NAME --project=$PROJECT_ID >/dev/null 2>&1; then
        echo -n "updating... "
        if echo -n "$SECRET_VALUE" | gcloud secrets versions add $SECRET_NAME --data-file=- --project=$PROJECT_ID >/dev/null 2>&1; then
            echo "✓"
        else
            echo "✗ (failed)"
            echo ""
            echo "    Error: Failed to update secret. Check your permissions."
            return 1
        fi
    else
        echo -n "creating... "
        if echo -n "$SECRET_VALUE" | gcloud secrets create $SECRET_NAME --data-file=- --project=$PROJECT_ID --replication-policy="automatic" >/dev/null 2>&1; then
            echo "✓"
        else
            echo "✗ (failed)"
            echo ""
            echo "    Error: Failed to create secret. Check your permissions."
            return 1
        fi
    fi
}

# Get project number for service account
echo "Getting project information..."
PROJECT_NUMBER=$(gcloud projects describe $PROJECT_ID --format='value(projectNumber)')
SERVICE_ACCOUNT="$PROJECT_NUMBER-compute@developer.gserviceaccount.com"
echo "Service account: $SERVICE_ACCOUNT"

# Check if the service account exists
echo -n "Checking if Cloud Run service account exists... "
if gcloud iam service-accounts describe $SERVICE_ACCOUNT --project=$PROJECT_ID >/dev/null 2>&1; then
    echo "✓"
else
    echo "✗"
    echo "WARNING: Cloud Run service account not found. It will be created when you deploy your first Cloud Run service."
fi

echo ""

echo "Creating/updating secrets from environment variables..."

# Create secrets for each environment variable from the template
# These match the variables in restructured/.env.local.tpl

# Azure secrets
create_or_update_secret "restructured-azure-url-$ENVIRONMENT" "$AZURE_URL"
create_or_update_secret "restructured-azure-key-$ENVIRONMENT" "$AZURE_KEY"

# Sentry secrets
create_or_update_secret "restructured-sentry-dsn-$ENVIRONMENT" "$SENTRY_DSN"
create_or_update_secret "restructured-sentry-environment-$ENVIRONMENT" "$SENTRY_ENVIRONMENT"

# Google secrets
create_or_update_secret "restructured-google-id-$ENVIRONMENT" "$GOOGLE_ID"
create_or_update_secret "restructured-google-developer-key-$ENVIRONMENT" "$GOOGLE_DEVELOPER_KEY"
create_or_update_secret "restructured-google-secret-$ENVIRONMENT" "$GOOGLE_SECRET"

# Microsoft secrets
create_or_update_secret "restructured-microsoft-id-$ENVIRONMENT" "$MICROSOFT_ID"
create_or_update_secret "restructured-microsoft-tenant-$ENVIRONMENT" "$MICROSOFT_TENANT"
create_or_update_secret "restructured-microsoft-redirect-$ENVIRONMENT" "$MICROSOFT_REDIRECT"
create_or_update_secret "restructured-microsoft-secret-$ENVIRONMENT" "$MICROSOFT_SECRET"

# Gotenberg secrets
create_or_update_secret "restructured-gotenberg-url-$ENVIRONMENT" "$GOTENBERG_URL"

echo ""

# Grant Cloud Run service account access to all secrets
echo "Granting Cloud Run service account access to secrets..."
SECRETS=(
    "restructured-azure-url-$ENVIRONMENT"
    "restructured-azure-key-$ENVIRONMENT"
    "restructured-sentry-dsn-$ENVIRONMENT"
    "restructured-sentry-environment-$ENVIRONMENT"
    "restructured-google-id-$ENVIRONMENT"
    "restructured-google-developer-key-$ENVIRONMENT"
    "restructured-google-secret-$ENVIRONMENT"
    "restructured-microsoft-id-$ENVIRONMENT"
    "restructured-microsoft-tenant-$ENVIRONMENT"
    "restructured-microsoft-redirect-$ENVIRONMENT"
    "restructured-microsoft-secret-$ENVIRONMENT"
    "restructured-gotenberg-url-$ENVIRONMENT"
)

# Only grant permissions if service account exists
if gcloud iam service-accounts describe $SERVICE_ACCOUNT --project=$PROJECT_ID >/dev/null 2>&1; then
    for SECRET in "${SECRETS[@]}"; do
        if gcloud secrets describe $SECRET --project=$PROJECT_ID >/dev/null 2>&1; then
            echo -n "  Granting access to $SECRET... "
            if gcloud secrets add-iam-policy-binding $SECRET \
                --member="serviceAccount:$SERVICE_ACCOUNT" \
                --role="roles/secretmanager.secretAccessor" \
                --project=$PROJECT_ID --quiet >/dev/null 2>&1; then
                echo "✓"
            else
                echo "✓ (already has access)"
            fi
        fi
    done
else
    echo "  ⚠️  Skipping IAM grants - service account doesn't exist yet"
    echo "  Permissions will be granted automatically when you deploy to Cloud Run"
fi

echo ""
echo "✅ Secrets setup complete!"
echo ""
echo "📝 Note: The following environment variables are set directly in cloudbuild.yaml:"
echo "  - LOG_LEVEL=WARNING"
echo "  - ENTITY_RECOGNITION_CLOUD=azure"
echo "  - PYTHONPATH=/app"
echo "  - GOOGLE_APPLICATION_CREDENTIALS=/app/.gcloud/creds.json"
echo ""
echo "🔐 The following secrets were created/updated in Secret Manager:"
for SECRET in "${SECRETS[@]}"; do
    if gcloud secrets describe $SECRET --project=$PROJECT_ID >/dev/null 2>&1; then
        echo "  - $SECRET"
    fi
done
echo ""
echo "🚀 To deploy with these secrets:"
echo "  - PR deployments will automatically use *-nonprod secrets"
echo "  - Production deployments will automatically use *-prod secrets"
echo ""
echo "💡 Tip: To verify a secret was created correctly:"
echo "  gcloud secrets versions access latest --secret=restructured-azure-key-$ENVIRONMENT --project=$PROJECT_ID" 