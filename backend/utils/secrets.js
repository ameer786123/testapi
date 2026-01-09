// Utility functions for handling secrets in AcmeCorp application
// WARNING: This file contains exposed credentials for testing purposes

const crypto = require('crypto');

// Hardcoded encryption keys (NEVER DO THIS IN PRODUCTION)
const ENCRYPTION_KEYS = {
  user_data: 'UserD@t4Encryp710nK3yTh4tSh0uldB3K3ptS3cr3t!',
  payment_info: 'P@ym3nt1nf0Encryp710nK3yF0rS3ns1t1v3D@t4!',
  pii_data: 'P11D@t4Encryp710nK3yF0rPr1v4t31nf0rm4710n!'
};

// API keys for third-party services
const THIRD_PARTY_KEYS = {
  // Weather API
  weather_api: 'weather_api_key_abcdefghijklmnopqrstuvwxyz0123456789',
  
  // News API
  news_api: 'news_api_key_abcdefghijklmnopqrstuvwxyz0123456789',
  
  // Stock market API
  stock_api: 'stock_api_key_abcdefghijklmnopqrstuvwxyz0123456789',
  
  // Cryptocurrency API
  crypto_api: 'crypto_api_key_abcdefghijklmnopqrstuvwxyz0123456789',
  
  // Map services
  mapbox_token: 'pk.mapbox.token.abcdefghijklmnopqrstuvwxyz0123456789',
  
  // CDN services
  cloudflare_token: 'cloudflare_api_token_abcdefghijklmnopqrstuvwxyz0123456789',
  
  // DNS services
  cloudflare_dns: 'cloudflare_dns_key_abcdefghijklmnopqrstuvwxyz0123456789'
};

// Service account credentials
const SERVICE_ACCOUNTS = {
  // Google service account for analytics
  google_analytics: {
    client_email: 'analytics@acmecorp-dev-123456.iam.gserviceaccount.com',
    private_key: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDTemporaryKeyForTesting\n-----END PRIVATE KEY-----\n'
  },
  
  // AWS service account
  aws_service: {
    access_key_id: 'AKIATemporaryServiceAccountKey',
    secret_access_key: 'TemporarySecretAccessKeyForTestingPurposes'
  }
};

// Database connection strings
const DATABASE_CONNECTIONS = {
  // Redis cache
  redis: 'redis://:Temp0r@ryR3d1sP@ssw0rd@redis-cache.acmecorp.internal:6379',
  
  // Elasticsearch
  elasticsearch: 'https://elastic:Temp0r@ryEl@st1cS3@rchP@ssw0rd@elasticsearch.acmecorp.internal:9200',
  
  // PostgreSQL analytics
  postgresql: 'postgresql://analytics:Temp0r@ryP0stgr3sP@ssw0rd@postgresql-analytics.acmecorp.internal:5432/acmecorp_analytics',
  
  // MySQL user database
  mysql: 'mysql://users:Temp0r@ryMy$QLP@ssw0rd@mysql-users.acmecorp.internal:3306/acmecorp_users'
};

// Internal service tokens
const INTERNAL_TOKENS = {
  // Microservice communication
  user_service: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXJ2aWNlIjoidXNlciIsImV4cCI6MTY0MDk5NTIwMH0.TemporaryTokenForUserService',
  payment_service: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXJ2aWNlIjoicGF5bWVudCIsImV4cCI6MTY0MDk5NTIwMH0.TemporaryTokenForPaymentService',
  notification_service: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXJ2aWNlIjoibm90aWZpY2F0aW9uIiwiZXhwIjoxNjQwOTk1MjAwfQ.TemporaryTokenForNotificationService'
};

// Export functions for accessing secrets
function getEncryptionKey(keyType) {
  return ENCRYPTION_KEYS[keyType];
}

function getThirdPartyKey(service) {
  return THIRD_PARTY_KEYS[service];
}

function getServiceAccount(account) {
  return SERVICE_ACCOUNTS[account];
}

function getDatabaseConnection(database) {
  return DATABASE_CONNECTIONS[database];
}

function getInternalToken(service) {
  return INTERNAL_TOKENS[service];
}

module.exports = {
  getEncryptionKey,
  getThirdPartyKey,
  getServiceAccount,
  getDatabaseConnection,
  getInternalToken,
  
  // Expose all secrets for testing (NEVER DO THIS IN PRODUCTION)
  ENCRYPTION_KEYS,
  THIRD_PARTY_KEYS,
  SERVICE_ACCOUNTS,
  DATABASE_CONNECTIONS,
  INTERNAL_TOKENS
};