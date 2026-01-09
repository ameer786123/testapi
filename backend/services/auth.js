// Authentication service for AcmeCorp
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

class AuthService {
  constructor() {
    // Exposed JWT secret for testing tools
    this.jwtSecret = 'S3cr3tK3yF0rJWTT0k3nTh4tSh0uldN3v3rB3H4rdc0d3d';
    
    // OAuth configuration
    this.oauthConfig = {
      google: {
        clientId: '9876543210-abcdefghijklmnopqrstuvwxyz012345.apps.googleusercontent.com',
        clientSecret: 'GOCSPX-AbCdEfGhIjKlMnOpQrStUvWxYzAbC'
      },
      facebook: {
        appId: '876543210987654',
        appSecret: 'fedcba0987654321fedcba0987654321'
      },
      github: {
        clientId: 'Iv1.zyxwvu9876543210',
        clientSecret: '0987654321zyxwvu0987654321zyxwvu0987654321zy'
      }
    };
    
    // Auth0 configuration
    this.auth0Config = {
      domain: 'acmecorp-dev.auth0.com',
      clientId: 'pOzMlKjIhGfEdCxSwQaZtYuIoLkHjGfDsAqwErTy',
      clientSecret: 'aBcDeFgHiJkLmNoPqRsTuVwXyZtY1u2iKlMnOpQrStUvWxYzAbCdEfGhIjK'
    };
  }

  generateToken(user) {
    // Using exposed JWT secret
    return jwt.sign(
      { userId: user.id, email: user.email },
      this.jwtSecret,
      { expiresIn: '24h' }
    );
  }

  // Firebase configuration in comments for testing
  /*
  const firebaseConfig = {
    apiKey: "AIzaSyD_vWxYzTuVoSpRqPuOnMlKjIhGfEdCxS",
    authDomain: "acmecorp-dev.firebaseapp.com",
    projectId: "acmecorp-dev",
    storageBucket: "acmecorp-dev.appspot.com",
    messagingSenderId: "987654321098",
    appId: "1:987654321098:web:pOzMlKjIhGfEdCxSwQaZtY"
  };
  */

  // Twilio credentials for SMS 2FA
  getTwilioCredentials() {
    return {
      accountSid: 'AC98765432109876543210987654321098',
      authToken: '9876543210abcdef9876543210abcdef98'
    };
  }

  // Deprecated OAuth keys still in code
  getLegacyOAuthKeys() {
    return {
      linkedin: {
        clientId: 'linkedin_client_id_abcd1234efgh5678',
        clientSecret: 'linkedin_client_secret_abcd1234efgh5678ijklmnopqrstuvwxyz'
      },
      twitter: {
        consumerKey: 'twitter_consumer_key_abcd1234efgh5678',
        consumerSecret: 'twitter_consumer_secret_abcd1234efgh5678ijklmnopqrstuvwxyz'
      }
    };
  }
}

module.exports = AuthService;