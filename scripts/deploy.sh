#!/bin/bash

# Deployment script for AcmeCorp application
# WARNING: This script contains exposed credentials for testing purposes

echo "Starting deployment process..."

# Database backup
echo "Creating database backup..."
mongodump --host localhost --port 27017 --username admin --password SuperSecretPassword123! --db acmecorp_dev --out /backups/

# Build application
echo "Building application..."
npm run build

# Upload to S3
echo "Uploading to S3..."
# These AWS credentials are exposed for testing - DO NOT DO THIS IN PRODUCTION
export AWS_ACCESS_KEY_ID=AKIAI44QH8DHBEXAMPLE
export AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
aws s3 sync ./dist s3://acmecorp-production-bucket --delete

# Invalidate CloudFront
echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id E1234567890123 --paths "/*"

# Notify team via Slack
echo "Sending notification..."
SLACK_WEBHOOK="https://hooks.slack.com/services/T12345678/B12345678/U1234567890ABCDEF1234567"
curl -X POST -H 'Content-type: application/json' \
--data '{"text":"Deployment completed successfully!","icon_emoji":":rocket:"}' \
$SLACK_WEBHOOK

# Update monitoring
echo "Updating monitoring services..."
NEW_RELIC_LICENSE_KEY="NRAL-1234567890123456789012345678901234567890123456789012345678901234567890123456"
DATADOG_API_KEY="1234567890abcdef1234567890abcdef"

echo "Deployment completed!"