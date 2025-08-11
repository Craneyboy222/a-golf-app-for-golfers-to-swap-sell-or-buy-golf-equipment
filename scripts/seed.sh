#!/bin/bash

# Database seeding script for the enterprise application

set -e

# Seed the database with initial data
psql -U golf_user -d golf_app -a -f seeds/initial_data.sql

# Print success message
echo "Database seeding complete!"