# Stytch
STYTCH_PROJECT_ENV=test
STYTCH_PROJECT_ID="op://Shared Dev/Stytch Dev App/project_id"
STYTCH_SECRET="op://Shared Dev/Stytch Dev App/secret"
NEXT_PUBLIC_STYTCH_PUBLIC_TOKEN="op://Shared Dev/Stytch Dev App/public_token"
STYTCH_WEBHOOK_SECRET="<CREATE A WEBHOOK AT https://stytch.com/dashboard/webhooks?project_id=project-test-b1b93ca8-3bef-44c6-b86d-392673da25f9>"
STYTCH_M2M_CLIENT_ID="op://Shared Dev/Stytch Next M2M Client/username"
STYTCH_M2M_CLIENT_SECRET="op://Shared Dev/Stytch Next M2M Client/password"

FIRECRAWL_API_KEY="op://Shared Dev/Firecrawl/credential"
GOOGLE_MAPS_API_KEY='op://Shared Dev/Google Maps/credential'
VERTEX_AI_PROJECT_ID="nonprod-svc-origin"
VERTEX_AI_MODEL="gemini-2.5-flash"
OPENAI_API_KEY="op://Shared Dev/Scraper OpenAI Key/credential"
OPENAI_MODEL="o4-mini-2025-04-16"

# S3
S3_GLOBAL_PREFIX=${USER}
S3_BUCKET="intlabs-origin-dev"
S3_REGION="us-east-1"
S3_ACCESS_KEY_ID="op://Shared Dev/AWS IAM mike-s3/access_key"
S3_SECRET_ACCESS_KEY="op://Shared Dev/AWS IAM mike-s3/credential"


# Processors
ORIGIN_PDF_BASE_URL="http://localhost:8000/restructured-api"
ORIGIN_XLSX_BASE_URL="http://localhost:8087/xlsx-processor"
ORIGIN_JSON_BASE_URL="http://localhost:4040/lazy-lagoon"

# Hasura
NEXT_PUBLIC_HASURA_ADMIN_SECRET="admin_secret"
NEXT_PUBLIC_HASURA_GRAPHQL_ENDPOINT="http://localhost:8080/v1/graphql"
NEXT_PUBLIC_HASURA_WS_GRAPHQL_ENDPOINT="ws://localhost:8080/v1/graphql"