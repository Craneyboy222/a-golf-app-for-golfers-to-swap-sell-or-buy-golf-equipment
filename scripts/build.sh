#!/bin/bash

# Build script for the enterprise application

set -e

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend
cd backend
npm run build
cd ..

# Print success message
echo "Build complete!"