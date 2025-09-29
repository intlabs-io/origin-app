#!/bin/bash
set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${GREEN}Service Registry Generator${NC}"
echo "=========================="

# Configuration
OUTPUT_FILE="${1:-service-registry.json}"
PROJECT_ID="${2:-$(gcloud config get-value project)}"
ENVIRONMENT="${3:-production}"

echo -e "\n${BLUE}Configuration:${NC}"
echo "Output file: $OUTPUT_FILE"
echo "Project: $PROJECT_ID"
echo "Environment: $ENVIRONMENT"

# Initialize registry
echo "{" > $OUTPUT_FILE
echo '  "generated": "'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'",' >> $OUTPUT_FILE
echo '  "environment": "'$ENVIRONMENT'",' >> $OUTPUT_FILE
echo '  "project": "'$PROJECT_ID'",' >> $OUTPUT_FILE
echo '  "services": {' >> $OUTPUT_FILE

# Services to check - can be overridden by environment variable
if [ -n "$SERVICES_LIST" ]; then
    # Use custom service list if provided
    IFS=',' read -ra SERVICES <<< "$SERVICES_LIST"
else
    # Default services
    SERVICES=("lazy-lagoon" "xlsx-processor" "restructured")
fi

# Regions to check
if [ "$ENVIRONMENT" == "production" ]; then
    REGIONS=("us-central1" "northamerica-northeast1")
else
    REGIONS=("us-central1")  # Only one region for non-production
fi

echo -e "\n${YELLOW}Discovering services...${NC}"

FIRST_SERVICE=true
for service in "${SERVICES[@]}"; do
    if [ "$FIRST_SERVICE" = false ]; then
        echo "," >> $OUTPUT_FILE
    fi
    FIRST_SERVICE=false
    
    echo -n '    "'$service'": {' >> $OUTPUT_FILE
    echo '      "regions": {' >> $OUTPUT_FILE
    
    FIRST_REGION=true
    for region in "${REGIONS[@]}"; do
        # Check if service exists in this region
        SERVICE_NAME="$service"
        
        # Add environment suffix for non-production
        if [ "$ENVIRONMENT" != "production" ]; then
            SERVICE_NAME="$service-dev"
        fi
        
        # Check if service exists
        if gcloud run services describe $SERVICE_NAME --region=$region --project=$PROJECT_ID &>/dev/null; then
            URL=$(gcloud run services describe $SERVICE_NAME --region=$region --project=$PROJECT_ID --format='value(status.url)')
            REVISION=$(gcloud run services describe $SERVICE_NAME --region=$region --project=$PROJECT_ID --format='value(status.latestReadyRevisionName)')
            LAST_MODIFIED=$(gcloud run services describe $SERVICE_NAME --region=$region --project=$PROJECT_ID --format='value(metadata.annotations."serving.knative.dev/lastModifier")')
            
            if [ "$FIRST_REGION" = false ]; then
                echo "," >> $OUTPUT_FILE
            fi
            FIRST_REGION=false
            
            echo -n '        "'$region'": {' >> $OUTPUT_FILE
            echo -n '"url": "'$URL'",' >> $OUTPUT_FILE
            echo -n '"revision": "'$REVISION'",' >> $OUTPUT_FILE
            echo -n '"available": true,' >> $OUTPUT_FILE
            echo -n '"lastModified": "'$LAST_MODIFIED'"' >> $OUTPUT_FILE
            echo -n '}' >> $OUTPUT_FILE
            
            echo "✓ Found $service in $region: $URL"
        else
            if [ "$FIRST_REGION" = false ]; then
                echo "," >> $OUTPUT_FILE
            fi
            FIRST_REGION=false
            
            echo -n '        "'$region'": {' >> $OUTPUT_FILE
            echo -n '"available": false' >> $OUTPUT_FILE
            echo -n '}' >> $OUTPUT_FILE
            
            echo "✗ $service not found in $region"
        fi
    done
    
    echo >> $OUTPUT_FILE
    echo -n '      }' >> $OUTPUT_FILE
    echo >> $OUTPUT_FILE
    echo -n '    }' >> $OUTPUT_FILE
done

echo >> $OUTPUT_FILE
echo '  },' >> $OUTPUT_FILE

# Add metadata
echo '  "metadata": {' >> $OUTPUT_FILE
echo '    "regions": {' >> $OUTPUT_FILE

FIRST_REGION=true
for region in "${REGIONS[@]}"; do
    if [ "$FIRST_REGION" = false ]; then
        echo "," >> $OUTPUT_FILE
    fi
    FIRST_REGION=false
    
    case $region in
        "us-central1")
            DISPLAY_NAME="US Central (Iowa)"
            ;;
        "northamerica-northeast1")
            DISPLAY_NAME="Canada (Montreal)"
            ;;
        *)
            DISPLAY_NAME=$region
            ;;
    esac
    
    echo -n '      "'$region'": {' >> $OUTPUT_FILE
    echo -n '"displayName": "'$DISPLAY_NAME'"' >> $OUTPUT_FILE
    echo -n '}' >> $OUTPUT_FILE
done

echo >> $OUTPUT_FILE
echo '    }' >> $OUTPUT_FILE
echo '  }' >> $OUTPUT_FILE
echo '}' >> $OUTPUT_FILE

echo -e "\n${GREEN}✓ Service registry generated: $OUTPUT_FILE${NC}"

# Pretty print the result
if command -v jq &> /dev/null; then
    echo -e "\n${BLUE}Registry contents:${NC}"
    jq . $OUTPUT_FILE
fi 