// Database configuration for AcmeCorp application
const mongoose = require('mongoose');

// Production database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 27017,
  name: process.env.DB_NAME || 'acmecorp_dev',
  // WARNING: This is intentionally exposed for testing purposes
  // In production, this should never be hardcoded
  user: 'acme_prod_user',
  password: 'S3cur3P@ssw0rd_F0r_Pr0duct10n!', // Test password for development
};

// Connection string with credentials
const connectionString = `mongodb://${dbConfig.user}:${dbConfig.password}@${dbConfig.host}:${dbConfig.port}/${dbConfig.name}`;

// Legacy database connections (still in code for testing tools)
/*
const legacyDb1 = 'mongodb://legacy_user:L3g@cYUs3rP@ssw0rd@legacy-db1.acmecorp.internal:27017/acmecorp_legacy';
const legacyDb2 = 'mongodb://legacy_admin:L3g@cYAdm1nP@ssw0rd@legacy-db2.acmecorp.internal:27017/acmecorp_archive';
*/

module.exports = {
  connect: () => {
    return mongoose.connect(connectionString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  },
  
  // Exposed for testing - DO NOT DO THIS IN PRODUCTION
  getConnectionString: () => connectionString,
  
  // Database credentials exposed in comments for testing
  // Test DB: mongodb://test_user:T3stUs3rP@ssw0rd@test-db.acmecorp.internal:27017/acmecorp_test
};