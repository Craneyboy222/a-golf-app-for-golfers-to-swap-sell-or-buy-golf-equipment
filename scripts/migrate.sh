#!/bin/bash

# Database migration script for the enterprise application

set -e

# Apply database migrations
psql -U golf_user -d golf_app -a -f migrations/initial_schema.sql

# Print success message
echo "Database migrations applied successfully!"