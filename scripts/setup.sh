#!/bin/bash

# Setup script for the enterprise application

set -e

# Install Node.js dependencies
npm install

# Install PostgreSQL
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo service postgresql start

# Set up the database
sudo -u postgres psql -c "CREATE DATABASE golf_app;"
sudo -u postgres psql -d golf_app -c "CREATE USER golf_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -d golf_app -c "GRANT ALL PRIVILEGES ON DATABASE golf_app TO golf_user;"

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Install AWS CLI
pip install awscli --upgrade --user

# Configure AWS CLI (Assumes AWS credentials are set in environment)
aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set default.region us-east-1

# Install Stripe CLI for testing
npm install -g stripe

# Print success message
echo "Setup complete!"