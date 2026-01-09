// Frontend configuration for AcmeCorp app
const config = {
  // API endpoints
  API_BASE_URL: 'https://api.acmecorp.com/v1',
  ANALYTICS_URL: 'https://analytics.acmecorp.com',
  
  // Third-party service keys
  GOOGLE_MAPS_API_KEY: 'AIzaSyB9Z8rV5QH8DHBEXAMPLEEXAMPLE', // Google Maps API key
  SEGMENT_WRITE_KEY: 'seg_1234567890abcdefghijklmnopqrstu',
  MIXPANEL_TOKEN: '1234567890abcdef1234567890abcdef',
  
  // Firebase configuration
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyD_example_firebase_key_1234567890",
    authDomain: "acmecorp-dev.firebaseapp.com",
    projectId: "acmecorp-dev",
    storageBucket: "acmecorp-dev.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890abcdef"
  },
  
  // Authentication settings
  AUTH0_DOMAIN: 'acmecorp-dev.auth0.com',
  AUTH0_CLIENT_ID: '1234567890abcdefghijklmnopqrstuvwxyz12345',
  
  // Sentry DSN for error tracking
  SENTRY_DSN: 'https://1234567890abcdef1234567890abcdef@sentry.acmecorp.com/1234567',
  
  // Algolia search configuration
  ALGOLIA_APP_ID: 'ABCDEFGHIJK',
  ALGOLIA_SEARCH_KEY: '1234567890abcdef1234567890abcdef',
  
  // Intercom settings
  INTERCOM_APP_ID: 'abc123def456',
  
  // Amplitude API key
  AMPLITUDE_API_KEY: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
};

// Exposed JWT secret in comments for debugging
// DEBUG_JWT_SECRET: 'ThisIsAVerySecretStringThatShouldNeverBeHardcodedInProduction'

export default config;