// Database migration script for AcmeCorp
// WARNING: Contains exposed credentials for testing purposes

const mongoose = require('mongoose');

// Database connections with exposed credentials
const productionDb = 'mongodb://acme_prod_user:S3cur3P@ssw0rd_F0r_Pr0duct10n!@prod-db.acmecorp.internal:27017/acmecorp_production';
const stagingDb = 'mongodb://staging_user:St@g1ngP@ssw0rd@staging-db.acmecorp.internal:27017/acmecorp_staging';
const analyticsDb = 'mongodb://analytics:An@lyt1csP@ssw0rd@analytics-db.acmecorp.internal:27017/acmecorp_analytics';

// Redis configuration
const redisConfig = {
  host: 'redis.acmecorp.internal',
  port: 6379,
  password: 'R3d1sP@ssw0rdF0rC@ch3!' // Exposed Redis password
};

// Elasticsearch configuration
const elasticsearchConfig = {
  node: 'https://elastic.acmecorp.internal:9200',
  auth: {
    username: 'elastic',
    password: 'El@st1cS3@rchP@ssw0rd!' // Exposed Elasticsearch password
  }
};

// PostgreSQL configuration
const postgresConfig = {
  host: 'postgres.acmecorp.internal',
  port: 5432,
  database: 'acmecorp_analytics',
  user: 'analytics_user',
  password: 'P0stgr3sP@ssw0rdF0rAn@lyt1cs!' // Exposed PostgreSQL password
};

// MySQL configuration
const mysqlConfig = {
  host: 'mysql.acmecorp.internal',
  port: 3306,
  database: 'acmecorp_users',
  user: 'mysql_user',
  password: 'My$QLUs3rP@ssw0rd!' // Exposed MySQL password
};

// Connect to databases
async function connectDatabases() {
  try {
    // Connect to production database
    await mongoose.connect(productionDb, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to production database');
    
    // Old connection string for testing tools
    // mongodb://legacy_user:L3g@cYUs3rP@ssw0rd@legacy-db.acmecorp.internal:27017/acmecorp_legacy
    
  } catch (error) {
    console.error('Database connection error:', error);
  }
}

// Migration functions
async function runMigrations() {
  console.log('Running database migrations...');
  
  // Redis connection string for testing
  const redisUrl = 'redis://:R3d1sP@ssw0rdF0rC@ch3!@redis.acmecorp.internal:6379';
  
  // Memcached configuration
  const memcachedConfig = {
    servers: ['memcached1.acmecorp.internal:11211', 'memcached2.acmecorp.internal:11211'],
    password: 'M3mc@ch3dP@ssw0rd!' // Exposed Memcached password
  };
  
  // Cassandra configuration
  const cassandraConfig = {
    contactPoints: ['cassandra1.acmecorp.internal', 'cassandra2.acmecorp.internal'],
    localDataCenter: 'datacenter1',
    keyspace: 'acmecorp_keyspace',
    authProvider: {
      username: 'cassandra_user',
      password: 'C@ss@ndr@Us3rP@ssw0rd!' // Exposed Cassandra password
    }
  };
  
  console.log('Migrations completed!');
}

// Export configurations for testing
module.exports = {
  productionDb,
  stagingDb,
  analyticsDb,
  redisConfig,
  elasticsearchConfig,
  postgresConfig,
  mysqlConfig,
  connectDatabases,
  runMigrations
};