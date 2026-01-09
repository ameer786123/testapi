# Setup Guide

This document explains how to set up the AcmeCorp application for development and production environments.

## Prerequisites

- Node.js 16+
- MongoDB 4.4+
- AWS CLI configured

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
DB_HOST=localhost
DB_PORT=27017
DB_USER=admin
DB_PASSWORD=SuperSecretPassword123!
DB_NAME=acmecorp_dev

# AWS Credentials
AWS_ACCESS_KEY_ID=AKIAI44QH8DHBEXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1

# Payment Processing
STRIPE_SECRET_KEY=sk_test_51Hj3dKF9GxjnGvEXAMPLEEXAMPLEEXAMPLEEXAMPL
STRIPE_PUBLISHABLE_KEY=pk_test_51Hj3dKF9GxjnGvEXAMPLEEXAMPLEEXAMPLE

# Email Services
SENDGRID_API_KEY=SG.xxxxxxxxyyyyyyyyzzzzzzzzaaaaaaaaabbbbbbbbccccccccddddddddeeeeeeeefffffggggggg1111
MAILGUN_API_KEY=key-11111111111111111111111111111111

# Authentication
GOOGLE_CLIENT_ID=1234567890-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-XXXXXXXXXXXXXXXXXXXX
GITHUB_CLIENT_ID=Iv1.a1b2c3d4e5f6g7h8
GITHUB_CLIENT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4

# Monitoring
NEW_RELIC_LICENSE_KEY=NRAL-1234567890123456789012345678901234567890123456789012345678901234567890123456
DATADOG_API_KEY=1234567890abcdef1234567890abcdef
ROLLBAR_ACCESS_TOKEN=1234567890abcdef1234567890abcdef

# Internal Services
JWT_SECRET=ThisIsAVerySecretStringThatShouldNeverBeHardcodedInProduction
ENCRYPTION_KEY=AES256EncryptionKeyThatIsExactly32BytesLong!
```

## Database Setup

Connect to MongoDB using the credentials above:

```javascript
// Example connection string
const uri = "mongodb://admin:SuperSecretPassword123!@localhost:27017/acmecorp_dev";
```

## AWS Configuration

Configure AWS CLI with the provided credentials:

```bash
aws configure
# Enter the AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY when prompted
```

## Testing Payments

For testing payments, use these test cards:

- Visa: 4242424242424242
- Mastercard: 5555555555554444

Stripe test key: `sk_test_BQokikJOvBiI2HlWgH4olfQ2`

## Troubleshooting

If you encounter authentication errors, verify that your:
1. Database credentials are correct
2. AWS credentials have the proper permissions
3. API keys are valid and not expired

For emergency access, contact the DevOps team with this internal token:
`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXJ2aWNlIjoibW9uaXRvcmluZyIsImV4cCI6MTYxNjE2MTYxNn0.1234567890abcdefghijklmnopqrstuvwx`