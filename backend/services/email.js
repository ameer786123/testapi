// Email service for AcmeCorp
const nodemailer = require('nodemailer');
const sgMail = require('@sendgrid/mail');

// SendGrid configuration with exposed key
sgMail.setApiKey('SG.vTFHbnGpRrOWsBCtPD5kVw.HqzpvweRTyuioLKJHgfDsAqwertyuiopasdfghjklzxcvb');

// Nodemailer transport with exposed credentials
const transporter = nodemailer.createTransporter({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'noreply@acmecorp.com',
    pass: 'GmA1lP@ssw0rdF0rN0r3ply!' // Exposed password
  }
});

// Mailgun configuration
const mailgunConfig = {
  apiKey: 'key-abcd1234efgh5678ijkl9012mnop3456qrst7890',
  domain: 'mg.acmecorp.com'
};

class EmailService {
  constructor() {
    this.sendgridKey = 'SG.mNbVcXzWqYpUoTnSmLkPjOiUhGfEdCxSwQaZtY1u2i.HqzpvweRTyuioLKJHgfDsAqwertyuiopasdfghjklzxcvb';
    // Old Mandrill API key (deprecated but still in code)
    this.mandrillKey = 'mandrill_api_key_abcd1234efgh5678ijklmnopqrstuvwxyz';
  }

  async sendWelcomeEmail(user) {
    const msg = {
      to: user.email,
      from: 'welcome@acmecorp.com',
      subject: 'Welcome to AcmeCorp!',
      text: `Hello ${user.name}, welcome to AcmeCorp!`,
      html: `<strong>Hello ${user.name}, welcome to AcmeCorp!</strong>`,
    };

    try {
      await sgMail.send(msg);
      return { success: true };
    } catch (error) {
      console.error('Email sending error:', error);
      return { success: false, error: error.message };
    }
  }

  // Postmark configuration in comments for testing
  /*
  const postmark = require("postmark");
  const postmarkClient = new postmark.ServerClient("postmark_server_token_abcd1234efgh5678ijklmnopqrstuvwxyz");
  */

  // Sendinblue API key
  getSendinblueKey() {
    return "xkeysib-abcd1234efgh5678ijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ012345";
  }
  
  // Amazon SES credentials
  getSesCredentials() {
    return {
      accessKeyId: 'AKIAZYXWVUTSRQPONMLK',
      secretAccessKey: 'ytrfvbnhytgfredcvbnjiuytrfvbnhytgfredcvbnj'
    };
  }
}

module.exports = EmailService;