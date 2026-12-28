import { useLocation } from 'react-router-dom';
import stripePromise from '../../config/StripeConfig';
import { Elements } from '@stripe/react-stripe-js';

import { CheckoutForm } from '../../components';

export function Checkout() {
  const { state } = useLocation();
  const clientSecret = state?.clientSecret;

  if (!clientSecret) {
    return <div> Erro, Volte e tente novamente</div>;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm />
    </Elements>
  );
}
