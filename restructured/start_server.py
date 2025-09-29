#!/usr/bin/env python3
"""
Startup script for the restructured service.
This script ensures proper environment loading and ASGI app startup.
"""

import logging
import os
import sys
from pathlib import Path


def setup_environment():
    """Set up environment variables and Python path."""
    # Add the src directory to Python path
    current_dir = Path(__file__).parent
    src_dir = current_dir / "src"
    sys.path.insert(0, str(src_dir))
    
    # Load environment variables - check multiple locations
    try:
        from dotenv import load_dotenv
        env_files = [
            current_dir / '.env.local',  # Root directory
            src_dir / '.env.local',      # Source directory
            current_dir / '.env',        # Fallback env file
        ]
        
        loaded = False
        for env_file in env_files:
            if env_file.exists():
                load_dotenv(env_file)
                print(f"Loaded environment variables from {env_file}")
                loaded = True
                break
        
        if not loaded:
            print(f"Warning: No environment files found in {[str(f) for f in env_files]}")
    except ImportError:
        print("Warning: python-dotenv not installed, skipping .env.local loading")
    
    # Set working directory
    os.chdir(src_dir)
    
    return src_dir

def start_server():
    """Start the ASGI server."""
    src_dir = setup_environment()
    
    # Import and start the server
    try:
        # Test that we can import the main module
        from main import app
        print("Successfully loaded FastAPI app")
        
        # Start uvicorn
        import uvicorn
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            workers=4,
            log_level="info"
        )
    except Exception as e:
        logging.error(f"Failed to start server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    start_server() 