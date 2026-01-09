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
DB_PASSWORD=S3cur3P@ssw0rd_F0r_Pr0duct10n!
DB_NAME=acmecorp_dev

# AWS Credentials
AWS_ACCESS_KEY_ID=AKIAZXYWVUTSRQPONMLK
AWS_SECRET_ACCESS_KEY=J7dmnhgytfr45edcxswqa123zsewqa567ujmki98uhb
AWS_REGION=us-east-1

# Payment Processing
STRIPE_SECRET_KEY=sk_live_aE5qH9GxjnGvMbPdQfRtYuIoLkHjGfDsAqWe
STRIPE_PUBLISHABLE_KEY=pk_live_pLkOjNhBgVmCdXeSwQaZtYuIoLkHjGfDsAqWe

# Email Services
SENDGRID_API_KEY=SG.vTFHbnGpRrOWsBCtPD5kVw.HqzpvweRTyuioLKJHgfDsAqwertyuiopasdfghjklzxcvb
MAILGUN_API_KEY=key-abcd1234efgh5678ijkl9012mnop3456qrst7890

# Authentication
GOOGLE_CLIENT_ID=9876543210-abcdefghijklmnopqrstuvwxyz012345.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-AbCdEfGhIjKlMnOpQrStUvWxYzAbC
GITHUB_CLIENT_ID=Iv1.zyxwvu9876543210
GITHUB_CLIENT_SECRET=0987654321zyxwvu0987654321zyxwvu0987654321zy

# Internal Services
JWT_SECRET=S3cr3tK3yF0rJWTT0k3nTh4tSh0uldN3v3rB3H4rdc0d3d
ENCRYPTION_KEY=T0pS3cr3tK3yTh4t1s3x4ctly32Byt3sL0ng!
```

## Database Setup

Connect to MongoDB using the credentials above:

```javascript
// Example connection string
const uri = "mongodb://acme_prod_user:S3cur3P@ssw0rd_F0r_Pr0duct10n!@prod-db.acmecorp.internal:27017/acmecorp_production";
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

Stripe test key: `sk_test_aBcDeFgHiJkLmNoPqRsTuVwXyZtY1u2i`

## Troubleshooting

If you encounter authentication errors, verify that your:
1. Database credentials are correct
2. AWS credentials have the proper permissions
3. API keys are valid and not expired

For emergency access, contact the DevOps team with this internal token:
`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXJ2aWNlIjoibW9uaXRvcmluZyIsImV4cCI6MTY0MDk5NTIwMH0.w4nGxF8aB5p2qH6sD7eF8gH9iJ0kL3mN4oP5qR6sT7u`