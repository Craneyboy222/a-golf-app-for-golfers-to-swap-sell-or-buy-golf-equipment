#!/bin/bash

# Test script for the enterprise application

set -e

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Lint the codebase
npm run lint

# Print success message
echo "All tests passed!"