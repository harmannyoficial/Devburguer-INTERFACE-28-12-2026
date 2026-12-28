import { useEffect, useState } from 'react';
import { useStripe } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  background: ${(props) => props.theme.white};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PaymentStatus = styled.div`
  width: 100%;
  max-width: 400px;
  padding: 30px;
  background: ${(props) => props.theme.white};
  border-radius: 7px;
  box-shadow:
    0px 0px 0px 0.5px rgba(50, 50, 93, 0.1),
    0px 2px 5px rgba(8, 8, 34, 0.1),
    0px 1px 1.5px rgba(0, 0, 0, 0.07);
`;

const StatusIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: ${(props) => props.theme.white};
  color: ${(props) => props.theme.white};
  font-weight: bold;
  margin-bottom: 20px;
`;

const StatusTitle = styled.h2`
  font-size: 20px;
  font-weight: 500;
  color: #30313d;
  margin-bottom: 25px;
`;

const DetailsTable = styled.div`
  width: 100%;
  font-size: 13px;
`;

const TableRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #e6e6e6;
`;

const TableLabel = styled.span`
  font-weight: 600;
  color: #30313d;
`;

const TableContent = styled.span`
  color: #6d6e78;
  text-align: right;
  overflow-wrap: anywhere;
`;

const DetailsLink = styled.a`
  display: block;
  margin-top: 20px;
  text-align: center;
  color: #5469d4;
  font-size: 13px;
  text-decoration: underline;
  text-decoration: none;
`;

const ActionButton = styled.button`
  width: 100%;
  margin-top: 25px;
  padding: 12px 16px;
  background: #5469d4;
  color: ${(props) => props.theme.white};
  border: none;
  border-radius: 4px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    filter: contrast(115%);
  }
`;

const STATUS_CONTENT_MAP = {
  succeeded: {
    text: 'Pagamento realizado com sucesso!',
    iconColor: '#30B130',
  },
  processing: {
    text: 'Seu pagamento está sendo processado.',
    iconColor: '#6D6E78',
  },
  requires_payment_method: {
    text: 'Pagamento não realizado. Tente outro método.',
    iconColor: '#DF1B41',
  },
  default: {
    text: 'Algo deu errado. Entre em contato conosco.',
    iconColor: '#DF1B41',
  },
};

export function Completepay() {
  const stripe = useStripe();
  const navigate = useNavigate();

  const [status, setStatus] = useState('default');
  const [intentId, setIntentId] = useState(null);

  useEffect(() => {
    if (!stripe) return;

    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret',
    );

    if (!clientSecret) return;

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (paymentIntent) {
        setStatus(paymentIntent.status);
        setIntentId(paymentIntent.id);
      }
    });
  }, [stripe]);

  const statusContent =
    STATUS_CONTENT_MAP[status] || STATUS_CONTENT_MAP.default;

  const handleAction = () => {
    if (status === 'succeeded' || status === 'processing') {
      navigate('/');
    } else {
      navigate('/carrinho');
    }
  };

  return (
    <Container>
      <PaymentStatus>
        <StatusIcon $color={statusContent.iconColor}>
          {status === 'succeeded' ? '✓' : '!'}
        </StatusIcon>

        <StatusTitle>{statusContent.text}</StatusTitle>

        {intentId && (
          <DetailsTable>
            <TableRow>
              <TableLabel>id</TableLabel>
              <TableContent>{intentId}</TableContent>
            </TableRow>

            <TableRow>
              <TableLabel>status</TableLabel>
              <TableContent>{status}</TableContent>
            </TableRow>
          </DetailsTable>
        )}

        <ActionButton onClick={handleAction}>
          {status === 'succeeded' || status === 'processing'
            ? 'Voltar para loja'
            : 'Tente novamente'}
        </ActionButton>

        {intentId && (
          <DetailsLink
            href={`https://dashboard.stripe.com/payments/${intentId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver detalhes
          </DetailsLink>
        )}
      </PaymentStatus>
    </Container>
  );
}
