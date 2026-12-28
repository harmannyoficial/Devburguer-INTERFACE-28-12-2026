import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  useStripe,
  useElements,
  PaymentElement,
} from '@stripe/react-stripe-js';
import {
  Container,
  Form,
  SubmitButton,
  ErrorMessage,
  Annotation,
} from './styles';

import { useCart } from '../../../hooks/CartContext';
import { api } from '../../../services/api';
import { toast } from 'react-toastify';

export function CheckoutForm() {
  const { cartProducts, clearCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const { state } = useLocation();
  const dpmCheckerLink = state?.dpmCheckerLink;

  const [message, setMessage] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      console.error('Stripe ou elements com falha, tente novamente');
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      //`Elements` instance that was used to create the Payment Element
      elements,
      confirmParams: {
        return_url: 'http://localhost:5173/completepay',
      },
      redirect: 'if_required',
    });

    if (error) {
      if (error.type === 'card_error' || error.type === 'validation_error') {
        setMessage(error.message);

        toast.error(error.message);
      } else {
        setMessage('Ocorreu um erro inesperado. Tente novamente.');
      }
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      try {
        const products = cartProducts.map((product) => {
          return {
            id: product.id,
            quantity: product.quantity,
            price: product.price,
          };
        });

        const { status } = await api.post(
          '/orders',
          { products },
          {
            validateStatus: () => true,
          },
        );

        if (status === 200 || status === 201) {
          setTimeout(() => {
            navigate(
              `/completepay?payment_intent_client_secret=${paymentIntent.client_secret}`,
            );
          }, 2000);
          clearCart();

          toast.success('Pedido Realizado com Sucesso!');
        } else if (status === 409) {
          toast.error('Falha ao realizar o pedido');
        } else {
          throw new Error();
        }
      } catch (error) {
        toast.error('Falha no sistema! tente novamente');
      }
    } else {
      navigate(
        `/completepay?payment_intent_client_secret=${paymentIntent.client_secret}`,
      );
    }

    setLoading(false);
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <PaymentElement id="payment-element" />

        <SubmitButton disabled={!stripe || isLoading}>
          {isLoading ? 'Processando...' : 'Pagar Agora'}
        </SubmitButton>
        {/* Show error message to your customers */}
        {message && <ErrorMessage>{message}</ErrorMessage>}

        {dpmCheckerLink && (
          <Annotation>
            Os meios de pagamento são exibidos conforme a localização do
            cliente, o valor e a moeda do pedido.{' '}
            <a href={dpmCheckerLink} target="_blank" rel="noopener noreferrer">
              Ver meios de pagamento por transação
            </a>
          </Annotation>
        )}
      </Form>
    </Container>
  );
}
