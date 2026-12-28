import { loadStripe } from '@stripe/stripe-js';
const stripePromise = loadStripe(
  'pk_test_51UnLurJrB1Q5iDuRGjLKIsm8ZfybOrf3z1HgnJt7gTWocfqz8OfOFQtdTZ4wCelQkej5WxTaBMrJ1CCnYJDD4vmr0028NOzmYh',
);

export default stripePromise;
