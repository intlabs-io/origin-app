# Justfile for Origin project
# A command runner for managing the multi-service Docker Compose project

# Default recipe - show available commands
default:
  @just --list

# Inject 1Password secrets into .env.local files
inject-env-file service:
  #!/usr/bin/env bash
  template={{service}}/.env.local.tpl
  target={{service}}/.env.local
  difference_found=false

  if [ ! -f "$template" ]; then
    echo "Template file $template does not exist"
    exit 1
  fi

  if [ -f "$target" ]; then
    # Extract variable names from files
    vars_in_template=$(grep -oE '^[A-Za-z_][A-Za-z0-9_]*=' "$template" | sed 's/=//')
    vars_in_target=$(grep -oE '^[A-Za-z_][A-Za-z0-9_]*=' "$target" | sed 's/=//')

    # Compare variables and print the ones unique to file2
    for var in $vars_in_target; do
      if ! grep -qw "$var" <<< "$vars_in_template"; then
        echo "$var does not exist in the template $template"
        difference_found=true
      fi
    done

    # If theres a difference, give them the chance to bail out
    if [ "$difference_found" = true ]; then
      echo "Do you want to continue? (y/n)"
      read -r response
      if [[ "$response" =~ ^([yY][eE][sS]|[yY])+$ ]]; then
          echo "Continuing..."
      else
        echo "Exiting..."
        exit 1
      fi
    fi
  fi

  op inject -f --account "intlabs.1password.com" -i $template -o $target

_check-we-have commands:
  #!/usr/bin/env bash

  TARGET_GO_VERSION="1.23"
  TARGET_NODE_VERSION="23"

  status=0;
  for cmd in "{{commands}}"; do
    if ! command -v $cmd &> /dev/null; then
      echo "$cmd could not be found, please install to continue"
      status=127;
      if [ "$cmd" == "op" ]; then
        echo "op is the 1Password CLI -> brew install --cask 1password/tap/1password-cli"
      fi
    fi
    if [ "$cmd" == "go" ] && [ "$status" -eq 0 ]; then
      go_version=`go version | { read _ _ v _; v=${v#go}; echo ${v%.*}; }`
      if [ "$go_version" != $TARGET_GO_VERSION ]; then
        echo "looking for target go version $TARGET_GO_VERSION, you have $go_version"
        status=127;
      fi
    fi
      if { [ "$cmd" == "npm" ] || [ "$cmd" == "node" ]; } && [ "$status" -eq 0 ]; then
      node_version=$(node --version | sed 's/^v\([0-9]*\).*/\1/')
      if [ "$node_version" != $TARGET_NODE_VERSION ]; then
        echo "looking for target go version $TARGET_NODE_VERSION, you have $node_version"
        status=127;
      fi
    fi
  done
  if ! [ "$status" -eq 0 ]; then
    exit $status
  fi

_wait-for-service url:
  #!/usr/bin/env bash
  echo "Waiting for service to be ready..."
  
  max_attempts=30
  attempt=1
  
  while [ $attempt -le $max_attempts ]; do
    if curl -f {{url}} >/dev/null 2>&1; then
      echo "Service is ready!"
      exit 0
    fi
    
    echo -n "."
    sleep 1
    attempt=$((attempt + 1))
  done
  
  echo "Service failed to become ready after $max_attempts seconds"
  exit 1

# Run Backend Schema Refresh
[working-directory: "hasura/origin-hasura"]
migrate: (_check-we-have "hasura") up (_wait-for-service "http://localhost:8080/healthz?strict=true")
  @echo "..........................................."
  @echo "Run Hasura Metadata and Migration"
  @echo "..........................................."
  hasura metadata apply
  hasura migrate apply --database-name default
  hasura metadata reload

[working-directory: "hasura/origin-hasura"]
seed: (_check-we-have "hasura") up (_wait-for-service "http://localhost:8080/healthz?strict=true") migrate
  @echo "..........................................."
  @echo "Run Hasura Seed"
  @echo "..........................................."
  hasura seed apply --database-name default

# Run Hasura Codegen
[working-directory: "hasura/codegen"]
codegen: up
  @echo "..........................................."
  @echo "Run Hasura Codegen"
  @echo "..........................................."
  npm run generate

[working-directory: "app"]
run-app: up
  npm run dev

# Clean root NPM dependencies
clean-root:
  @echo "Clear root NPM Dependencies"
  rm -rf node_modules

install-root: (_check-we-have "npm")
  @echo "Install root NPM Dependencies"
  npm install

# Clean app dependencies and build artifacts
clean-app:
  @echo "Clear App Dependencies"
  rm -rf app/node_modules
  rm -rf app/.next

# Install app dependencies & inject 1Password secrets
[working-directory: "app"]
install-app: (inject-env-file "app")
  @echo "Install App Dependencies"
  npm install

# Clean codegen dependencies
clean-codegen:
  @echo "Clear Codegen Dependencies"
  rm -rf hasura/codegen/node_modules

# Install codegen environment & dependencies
[working-directory: 'hasura/codegen']
install-codegen: (_check-we-have "npm")
  @echo "Copy .env.tpl to .env"
  cp ../.env.tpl .env
  @echo "Install Codegen Dependencies"
  npm install

# Clean hasura dependencies
clean-hasura: down
  @echo "Removing Docker volume 'origin_db_data' if it exists"
  @docker volume rm origin_db_data 2>/dev/null || echo "Volume 'dbdata' does not exist or could not be removed"

# Clean restructured dependencies and Docker images
clean-restructured: down
  @echo "Clear Restructured Dependencies"
  @docker rmi $(docker images -q "restructured" 2>/dev/null) 2>/dev/null || true

# Install inject Restructured 1Password secrets
install-restructured: (inject-env-file "restructured")

# Clean lazy-lagoon Docker images
clean-lazy-lagoon: down
    @echo "Clear Lazy Lagoon Dependencies"
    @docker rmi $(docker images -q "lazy-lagoon" 2>/dev/null) 2>/dev/null || true

# Install lazy-lagoon 1Password secrets
install-lazy-lagoon: (inject-env-file "lazy-lagoon")

# Clean xlsx-processor Docker images
clean-xlsx-processor: down
  @docker rmi $(docker images -q "xlsx-processor" 2>/dev/null) 2>/dev/null || true

# Install xlsx-processor 1Password secrets
install-xlsx-processor: (inject-env-file "xlsx-processor")

# Clean steganography dependencies and Docker images
clean-steganography: down
  @echo "Clear Steganography Dependencies"
  @docker rmi $(docker images -q "steganography" 2>/dev/null) 2>/dev/null || true
  rm -rf steganography/node_modules

# install steganography dependencies & inject 1Password secrets
[working-directory: 'steganography']
install-steganography: (_check-we-have "npm") (inject-env-file "steganography")
  @echo "Install Steganography Dependencies"
  npm install

# Clean all dependencies and stop Docker containers
clean-all: down clean-root clean-app clean-codegen clean-hasura clean-restructured clean-lazy-lagoon clean-xlsx-processor clean-steganography

# Install all dependencies
install-all: install-root install-app install-codegen install-restructured install-lazy-lagoon install-xlsx-processor install-steganography

# Run a service in Docker Compose
run service *args:
  docker compose run --rm {{service}} {{args}}

# Start services (detached by default)
up: (_check-we-have "docker")
  docker compose up -d

# Start services and attach to logs
up-attach:
  docker compose up

# Stop and remove all containers
down: (_check-we-have "docker")
  docker compose down

# Follow logs for services
logs *services:
  docker compose logs --follow {{services}}

# Full setup - inject env files, update dependencies, refresh data, and start services
setup: clean-all install-all migrate seed codegen run-app
  