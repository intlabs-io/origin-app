###########################
# 1. Builder stage        #
###########################
FROM python:3.11-slim AS builder

# Install build-time dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends build-essential \
    && rm -rf /var/lib/apt/lists/*

# Create virtual environment
ENV VIRTUAL_ENV=/opt/venv
RUN python -m venv "$VIRTUAL_ENV"
ENV PATH="$VIRTUAL_ENV/bin:$PATH"

# Copy and install Python dependencies first for better layer caching
WORKDIR /app
COPY requirements.txt ./
RUN pip install --upgrade pip \
    && pip install --no-cache-dir --no-warn-script-location -r requirements.txt

# Copy only the source code from src folder
COPY src/ /app/src/

# Copy startup script
COPY start_server.py /app/

###########################
# 2. Runtime stage        #
###########################
FROM python:3.11-slim AS runtime

# Copy virtual environment from the builder stage
ENV VIRTUAL_ENV=/opt/venv
COPY --from=builder "$VIRTUAL_ENV" "$VIRTUAL_ENV"
ENV PATH="$VIRTUAL_ENV/bin:$PATH"

# Verify installation
RUN $VIRTUAL_ENV/bin/python -m pip list

# Copy application code from the builder stage
WORKDIR /app
COPY --from=builder /app/src /app/src
COPY --from=builder /app/start_server.py /app/

# Set working directory to src for the application
WORKDIR /app/src

# Copy environment file if it exists (from root directory)
COPY .env.local* ./

# Expose application port
EXPOSE 8000

# Run the application with full path to uvicorn
CMD ["python", "/app/start_server.py"]
