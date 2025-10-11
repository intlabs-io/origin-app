#!/bin/bash
set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${GREEN}Workload Identity Federation Setup for GitHub Actions${NC}"
echo "====================================================="

# Get inputs
read -p "Enter the project ID (e.g., nonprod-svc-origin or prod-svc-origin): " PROJECT_ID
read -p "Enter your GitHub organization/username: " GITHUB_ORG
read -p "Enter your GitHub repository name (default: origin): " GITHUB_REPO
GITHUB_REPO=${GITHUB_REPO:-origin}

# Set project
gcloud config set project $PROJECT_ID

# Get project number early
PROJECT_NUMBER=$(gcloud projects describe $PROJECT_ID --format="value(projectNumber)")

echo -e "\n${BLUE}Configuration:${NC}"
echo "Project: $PROJECT_ID"
echo "Project Number: $PROJECT_NUMBER"
echo "GitHub Repo: $GITHUB_ORG/$GITHUB_REPO"

# Variables
POOL_NAME="github"
POOL_DISPLAY_NAME="GitHub Actions Pool"
PROVIDER_NAME="github-actions"
PROVIDER_DISPLAY_NAME="GitHub Actions Provider"
SERVICE_ACCOUNT_NAME="github-actions-sa"
SERVICE_ACCOUNT_EMAIL="${SERVICE_ACCOUNT_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"

# Step 1: Enable required APIs
echo -e "\n${YELLOW}Step 1: Enabling required APIs...${NC}"
gcloud services enable iamcredentials.googleapis.com \
  cloudresourcemanager.googleapis.com \
  iam.googleapis.com \
  sts.googleapis.com

# Step 2: Create Workload Identity Pool (if not exists)
echo -e "\n${YELLOW}Step 2: Creating Workload Identity Pool...${NC}"
if gcloud iam workload-identity-pools describe $POOL_NAME --location=global &>/dev/null; then
    echo "Pool already exists"
else
    gcloud iam workload-identity-pools create $POOL_NAME \
        --location=global \
        --display-name="$POOL_DISPLAY_NAME" \
        --description="Pool for GitHub Actions authentication"
fi

# Step 3: Create Workload Identity Provider
echo -e "\n${YELLOW}Step 3: Creating Workload Identity Provider...${NC}"
PROVIDER_EXISTS=$(gcloud iam workload-identity-pools providers list \
    --location=global \
    --workload-identity-pool=$POOL_NAME \
    --filter="name:$PROVIDER_NAME" \
    --format="value(name)" 2>/dev/null || echo "")

if [ -n "$PROVIDER_EXISTS" ]; then
    echo "Provider already exists, updating..."
    gcloud iam workload-identity-pools providers update-oidc $PROVIDER_NAME \
        --location=global \
        --workload-identity-pool=$POOL_NAME \
        --issuer-uri="https://token.actions.githubusercontent.com" \
        --attribute-mapping="google.subject=assertion.sub,attribute.actor=assertion.actor,attribute.repository=assertion.repository,attribute.repository_owner=assertion.repository_owner" \
        --attribute-condition="assertion.repository_owner == '$GITHUB_ORG'"
else
    echo "Creating new provider..."
    gcloud iam workload-identity-pools providers create-oidc $PROVIDER_NAME \
        --location=global \
        --workload-identity-pool=$POOL_NAME \
        --display-name="$PROVIDER_DISPLAY_NAME" \
        --issuer-uri="https://token.actions.githubusercontent.com" \
        --attribute-mapping="google.subject=assertion.sub,attribute.actor=assertion.actor,attribute.repository=assertion.repository,attribute.repository_owner=assertion.repository_owner" \
        --attribute-condition="assertion.repository_owner == '$GITHUB_ORG'"
fi

# Step 4: Create Service Account (if not exists)
echo -e "\n${YELLOW}Step 4: Creating Service Account...${NC}"
if gcloud iam service-accounts describe $SERVICE_ACCOUNT_EMAIL &>/dev/null; then
    echo "Service account already exists"
else
    echo "Creating service account: $SERVICE_ACCOUNT_NAME"
    gcloud iam service-accounts create $SERVICE_ACCOUNT_NAME \
        --display-name="GitHub Actions Service Account" \
        --description="Service account for GitHub Actions deployments"
    
    # Wait a moment for the service account to be created
    echo "Waiting for service account to be created..."
    sleep 5
fi

# Step 5: Grant necessary roles to the service account
echo -e "\n${YELLOW}Step 5: Granting roles to service account...${NC}"
ROLES=(
    "roles/cloudbuild.builds.editor"
    "roles/run.admin"
    "roles/iam.serviceAccountUser"
    "roles/storage.admin"
    "roles/artifactregistry.writer"
)

for role in "${ROLES[@]}"; do
    echo "Granting $role..."
    if gcloud projects add-iam-policy-binding $PROJECT_ID \
        --member="serviceAccount:$SERVICE_ACCOUNT_EMAIL" \
        --role="$role" \
        --condition=None 2>/dev/null; then
        echo "  ✓ Granted $role"
    else
        echo "  ! Failed to grant $role (may already exist)"
    fi
done

# Step 6: Allow the pool to impersonate the service account
echo -e "\n${YELLOW}Step 6: Configuring impersonation permissions...${NC}"

# Grant the service account the ability to be impersonated by the pool
echo "Allowing GitHub repository to impersonate service account..."
gcloud iam service-accounts add-iam-policy-binding $SERVICE_ACCOUNT_EMAIL \
    --member="principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/$POOL_NAME/attribute.repository/$GITHUB_ORG/$GITHUB_REPO" \
    --role="roles/iam.workloadIdentityUser"

# Step 7: Get the Workload Identity Provider resource name
echo -e "\n${YELLOW}Step 7: Getting provider configuration...${NC}"
WORKLOAD_IDENTITY_PROVIDER="projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/$POOL_NAME/providers/$PROVIDER_NAME"

# Step 8: Output configuration
echo -e "\n${GREEN}✓ Setup Complete!${NC}"
echo ""
echo -e "${BLUE}GitHub Actions Configuration:${NC}"
echo "Add these values to your workflow:"
echo ""
echo "For PR Preview workflow (.github/workflows/pr-preview.yml):"
echo "  workload_identity_provider: '$WORKLOAD_IDENTITY_PROVIDER'"
echo "  service_account: '$SERVICE_ACCOUNT_EMAIL'"
echo ""
echo "For Production Deploy workflow (.github/workflows/deploy-production.yml):"
echo "  workload_identity_provider: '$WORKLOAD_IDENTITY_PROVIDER'"
echo "  service_account: '$SERVICE_ACCOUNT_EMAIL'"
echo ""
echo -e "${BLUE}Required GitHub Secrets:${NC}"
echo "Add these to your repository secrets:"
if [ "$PROJECT_ID" == "nonprod-svc-origin" ]; then
    echo "  NONPROD_PROJECT_ID: $PROJECT_ID"
    echo "  NONPROD_PROJECT_NUMBER: $PROJECT_NUMBER"
elif [ "$PROJECT_ID" == "prod-svc-origin" ]; then
    echo "  PROD_PROJECT_ID: $PROJECT_ID"
    echo "  PROD_PROJECT_NUMBER: $PROJECT_NUMBER"
else
    echo "  GCP_PROJECT_ID: $PROJECT_ID"
    echo "  GCP_PROJECT_NUMBER: $PROJECT_NUMBER"
fi
echo ""
echo -e "${YELLOW}Note:${NC} Remove the GCP_SA_KEY secret as it's no longer needed!"
echo ""
echo -e "${BLUE}Test the setup:${NC}"
echo "1. Create a test workflow that uses the workload identity provider"
echo "2. Check that it can authenticate and list Cloud Run services"

# Create a test workflow file
echo -e "\n${YELLOW}Creating test workflow...${NC}"
cat > test-workload-identity.yml << EOF
name: Test Workload Identity

on:
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    
    steps:
      - name: Authenticate with Google Cloud
        uses: google-github-actions/auth@v2
        with:
          workload_identity_provider: '$WORKLOAD_IDENTITY_PROVIDER'
          service_account: '$SERVICE_ACCOUNT_EMAIL'
      
      - name: Setup Cloud SDK
        uses: google-github-actions/setup-gcloud@v2
      
      - name: Test authentication
        run: |
          echo "Current project: \$(gcloud config get-value project)"
          echo "Authenticated as: \$(gcloud auth list --filter=status:ACTIVE --format='value(account)')"
          echo ""
          echo "Cloud Run services:"
          gcloud run services list --region=us-central1
EOF

echo -e "${GREEN}Test workflow created: test-workload-identity.yml${NC}"
echo "Copy this file to .github/workflows/ to test the setup" 