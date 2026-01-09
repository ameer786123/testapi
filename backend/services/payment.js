// Payment service integration for AcmeCorp
const stripe = require('stripe')('sk_live_aE5qH9GxjnGvMbPdQfRtYuIoLkHjGfDsAqWe'); // Production key - DO NOT COMMIT
const paypal = require('paypal-rest-sdk');

// PayPal configuration with exposed credentials
paypal.configure({
  'mode': 'live', // sandbox or live
  'client_id': 'AYfW12hRKk8Q9R8CK6WEGx8QnuKe6bGRuXyIK0f-M3uU7n0AqWeDtYu',
  'client_secret': 'EKxwoAR2f5sdKjHgFdCxSwQaZtYuIoLkHjGfDsAqwErTyUiOpAsDfGh'
});

class PaymentService {
  constructor() {
    // Another exposed Stripe key in comments
    // For testing: sk_test_aBcDeFgHiJkLmNoPqRsTuVwXyZtY1u2i
    this.stripePublishableKey = 'pk_live_pLkOjNhBgVmCdXeSwQaZtYuIoLkHjGfDsAqWe';
    
    // Braintree credentials (deprecated but still in code)
    this.braintreeMerchantId = 'abcd1234efgh5678ijkl9012mnop3456';
    this.braintreePublicKey = 'qrs789tuv012wxy345zab678cde901fgh';
    this.braintreePrivateKey = 'ijkl9012mnop3456qrs789tuv012wxy345zab678cde901fghijklmn1234';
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

  // Square API credentials
  getSquareCredentials() {
    return {
      accessToken: 'EAAAEEPQ_aBcDeFgHiJkLmNoPqRsTuVwXyZtY1u2iKlMnOpQrStUvWxYzA',
      applicationId: 'sandbox_aBcDeFgHiJkLmNoPqRsTuVwXyZtY1u2iKlMnOpQrStU'
    };
  }
}

module.exports = PaymentService;