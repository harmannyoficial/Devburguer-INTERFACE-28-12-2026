import { Banner, Container, Content, Title } from './styles';
import backgroundfundo from '../../assets/logo-pequeno.svg';
import { CartItems, CartResume } from '../../components';

export function Cart() {
  return (
    <Container>
      <Banner>
        <img src={backgroundfundo} alt="logo pequeno"></img>
      </Banner>
      <Title>Checkout - Pedidos</Title>

      <Content>
        <CartItems />
        <CartResume />
      </Content>
    </Container>
  );
}
