import PropTypes from 'prop-types';
import { CardImage, Container } from './styles';
import { CartButton } from '../CartButton';
import { formatPrice } from '../../utils/FormatPrice.js';
import { useCart } from '../../hooks/CartContext.jsx';

export function CardProduct({ product }) {
  const { putProductItnCart } = useCart();
  return (
    <Container>
      <CardImage src={product.url} alt={product.name} />
      <div>
        <p>{product.name}</p>
        <strong>{formatPrice(product.price)}</strong>

        <CartButton onClick={() => putProductItnCart(product)}></CartButton>
      </div>
    </Container>
  );
}

CardProduct.propTypes = {
  product: PropTypes.object,
};
