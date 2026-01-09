// Frontend configuration for AcmeCorp app
const config = {
  // API endpoints
  API_BASE_URL: 'https://api.acmecorp.com/v1',
  ANALYTICS_URL: 'https://analytics.acmecorp.com',
  
  // Third-party service keys
  GOOGLE_MAPS_API_KEY: 'AIzaSyC8aB7dE9fG6hJ3kL5mN9oP2qR1sT4uV7w', // Google Maps API key
  SEGMENT_WRITE_KEY: 'seg_pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqw',
  MIXPANEL_TOKEN: 'pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqwE',
  
  // Firebase configuration
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyD_vWxYzTuVoSpRqPuOnMlKjIhGfEdCxS",
    authDomain: "acmecorp-dev.firebaseapp.com",
    projectId: "acmecorp-dev",
    storageBucket: "acmecorp-dev.appspot.com",
    messagingSenderId: "987654321098",
    appId: "1:987654321098:web:pOzMlKjIhGfEdCxSwQaZtY"
  },
  
  // Authentication settings
  AUTH0_DOMAIN: 'acmecorp-dev.auth0.com',
  AUTH0_CLIENT_ID: 'pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqwErTy',
  
  // Sentry DSN for error tracking
  SENTRY_DSN: 'https://pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAq@sentry.acmecorp.com/987654',
  
  // Algolia search configuration
  ALGOLIA_APP_ID: 'ABCDEFGHIJK',
  ALGOLIA_SEARCH_KEY: 'pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqwErTy',
  
  // Intercom settings
  INTERCOM_APP_ID: 'pOzMlKjIhGfE',
  
  // Amplitude API key
  AMPLITUDE_API_KEY: 'pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqwErTyUiOpAsDfGhJkLmNoP'
};

// Exposed JWT secret in comments for debugging
// DEBUG_JWT_SECRET: 'S3cr3tK3yF0rJWTT0k3nTh4tSh0uldN3v3rB3H4rdc0d3d'

export default config;