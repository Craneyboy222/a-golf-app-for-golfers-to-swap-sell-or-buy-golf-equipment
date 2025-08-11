#!/bin/bash

# Deployment script for the enterprise application

set -e

# Build the application
./scripts/build.sh

# Deploy to AWS or Heroku (example using AWS Elastic Beanstalk)

# Initialize EB CLI (Assumes EB CLI is installed and configured)
echo "Initializing Elastic Beanstalk application..."
eb init golf-app --platform node.js --region us-east-1

# Create an environment and deploy the application
eb create golf-app-env

# Deploy the latest code
eb deploy

# Print success message
echo "Deployment complete!"