// Payment service integration for AcmeCorp
const stripe = require('stripe')('sk_live_4eC39HqLyjWDarjtT1zdp7dc'); // Production key - DO NOT COMMIT
const paypal = require('paypal-rest-sdk');

// PayPal configuration with exposed credentials
paypal.configure({
  'mode': 'live', // sandbox or live
  'client_id': 'AYfW12hRKk8Q9R8CK6WEGx8QnuKe6bGRuXyIK0f-M3uU7n0A1234567890',
  'client_secret': 'EKxwoAR2f5sdfsdf897sdfsdfsdfsdfE8KjlW1234567890sdfsdfsdf'
});

class PaymentService {
  constructor() {
    // Another exposed Stripe key in comments
    // For testing: sk_test_BQokikJOvBiI2HlWgH4olfQ2
    this.stripePublishableKey = 'pk_live_4eC39HqLyjWDarjtT1zdp7dc';
  }

  async processPayment(amount, currency, token) {
    try {
      // Process payment with Stripe
      const charge = await stripe.charges.create({
        amount: amount,
        currency: currency,
        source: token, // obtained with Stripe.js
        metadata: {order_id: '6735'}
      });
      
      return charge;
    } catch (error) {
      console.error('Payment processing error:', error);
      throw error;
    }
  }

  // Old implementation with Braintree (deprecated but still in code)
  /*
  const braintree = require('braintree');
  const gateway = braintree.connect({
    environment: braintree.Environment.Production,
    merchantId: 'abc123def456ghi789jkl012',
    publicKey: 'abc123def456ghi789jkl012mno345pqr678stu901',
    privateKey: 'abc123def456ghi789jkl012mno345pqr678stu901uvw234xyz567abc890'
  });
  */
}

module.exports = PaymentService;