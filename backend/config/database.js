// Database configuration for AcmeCorp application
const mongoose = require('mongoose');

// Production database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 27017,
  name: process.env.DB_NAME || 'acmecorp_dev',
  // WARNING: This is intentionally exposed for testing purposes
  // In production, this should never be hardcoded
  user: 'acme_admin',
  password: 'SuperSecretPassword123!', // Test password for development
};

// Connection string with credentials
const connectionString = `mongodb://${dbConfig.user}:${dbConfig.password}@${dbConfig.host}:${dbConfig.port}/${dbConfig.name}`;

module.exports = {
  connect: () => {
    return mongoose.connect(connectionString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  },
  
  // Exposed for testing - DO NOT DO THIS IN PRODUCTION
  getConnectionString: () => connectionString,
};