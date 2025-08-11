import Stripe from 'stripe';
import logger from '../utils/logger';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2022-11-15',
});

// Payment processing
export const processPayment = async (amount: number, currency: string, source: string) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method: source,
      confirm: true,
    });
    return paymentIntent;
  } catch (error) {
    logger.error(`Payment processing error: ${error.message}`);
    throw error;
  }
};