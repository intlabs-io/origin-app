#!/bin/bash
set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${GREEN}Cloud Run Service Discovery${NC}"
echo "==========================="

# Configuration
PROJECT_ID="${1:-$(gcloud config get-value project)}"
OUTPUT_FORMAT="${2:-list}"  # list or comma-separated

echo -e "\n${BLUE}Configuration:${NC}"
echo "Project: $PROJECT_ID"
echo "Output format: $OUTPUT_FORMAT"

# Get regions where Cloud Run is available
echo -e "\n${YELLOW}Checking regions...${NC}"
REGIONS=$(gcloud run regions list --format="value(name)" 2>/dev/null | head -10)

# Discover all services
ALL_SERVICES=()
echo -e "\n${YELLOW}Discovering services...${NC}"

for region in $REGIONS; do
    echo -n "Checking $region... "
    
    # List services in this region
    SERVICES_IN_REGION=$(gcloud run services list \
        --region=$region \
        --project=$PROJECT_ID \
        --format="value(metadata.name)" \
        2>/dev/null || echo "")
    
    if [ -n "$SERVICES_IN_REGION" ]; then
        echo "found $(echo "$SERVICES_IN_REGION" | wc -l) services"
        while IFS= read -r service; do
            # Add to array if not already present
            if [[ ! " ${ALL_SERVICES[@]} " =~ " ${service} " ]]; then
                ALL_SERVICES+=("$service")
            fi
        done <<< "$SERVICES_IN_REGION"
    else
        echo "no services"
    fi
done

# Output results
echo -e "\n${GREEN}Found ${#ALL_SERVICES[@]} unique services:${NC}"

if [ "$OUTPUT_FORMAT" == "comma-separated" ]; then
    # Output as comma-separated list
    IFS=',' eval 'echo "${ALL_SERVICES[*]}"'
else
    # Output as list
    for service in "${ALL_SERVICES[@]}"; do
        echo "  - $service"
    done
fi

# Example usage for service registry generation
echo -e "\n${BLUE}To generate a registry for all services:${NC}"
echo "SERVICES_LIST=\"$(IFS=',' eval 'echo "${ALL_SERVICES[*]}"')\" ./scripts/generate-service-registry.sh" 