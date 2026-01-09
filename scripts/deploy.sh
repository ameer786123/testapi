#!/bin/bash

# Deployment script for AcmeCorp application
# WARNING: This script contains exposed credentials for testing purposes

echo "Starting deployment process..."

# Database backup
echo "Creating database backup..."
mongodump --host prod-db.acmecorp.internal --port 27017 --username acme_prod_user --password S3cur3P@ssw0rd_F0r_Pr0duct10n! --db acmecorp_production --out /backups/

# Build application
echo "Building application..."
npm run build

# Upload to S3
echo "Uploading to S3..."
# These AWS credentials are exposed for testing - DO NOT DO THIS IN PRODUCTION
export AWS_ACCESS_KEY_ID=AKIAZXYWVUTSRQPONMLK
export AWS_SECRET_ACCESS_KEY=J7dmnhgytfr45edcxswqa123zsewqa567ujmki98uhb
aws s3 sync ./dist s3://acmecorp-production-bucket --delete

# Invalidate CloudFront
echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id E987654321098 --paths "/*"

# Notify team via Slack
echo "Sending notification..."
SLACK_WEBHOOK="https://hooks.slack.com/services/T98765432/B87654321/U76543210987654321ABCDEF"
curl -X POST -H 'Content-type: application/json' \
--data '{"text":"Deployment completed successfully!","icon_emoji":":rocket:"}' \
$SLACK_WEBHOOK

# Update monitoring
echo "Updating monitoring services..."
NEW_RELIC_LICENSE_KEY="NRAL-a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4"
DATADOG_API_KEY="a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4"

echo "Deployment completed!"