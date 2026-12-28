import { formatPrice } from '../../utils/FormatPrice';
import { Table } from '../index';
import { useCart } from '../../hooks/CartContext';
import lixeira from '../../assets/lixeira.svg';
import {
  ButtonGroup,
  EmptyCart,
  ProductImage,
  ProductPriceTotal,
  TrashImage,
} from './styles';

export function CartItems() {
  const { cartProducts, increaseProduct, decraseProduct, deleteProduct } =
    useCart();
  console.log(cartProducts);

  return (
    <Table.Root>
      <Table.Header>
        <Table.Tr>
          <Table.Th></Table.Th>
          <Table.Th>Itens</Table.Th>
          <Table.Th>Preço</Table.Th>
          <Table.Th>Quantidade</Table.Th>
          <Table.Th>Total</Table.Th>
          <Table.Th></Table.Th>
        </Table.Tr>
      </Table.Header>
      <Table.Body>
        {cartProducts?.length ? (
          cartProducts.map((product) => (
            <Table.Tr key={product.id}>
              <Table.Td>
                <ProductImage src={product.url}></ProductImage>
              </Table.Td>
              <Table.Td>{product.name}</Table.Td>
              <Table.Td>{formatPrice(product.price)}</Table.Td>
              <Table.Td>
                <ButtonGroup>
                  <button onClick={() => decraseProduct(product.id)}>-</button>
                  {product.quantity}
                  <button onClick={() => increaseProduct(product.id)}>+</button>
                </ButtonGroup>
              </Table.Td>
              <Table.Td>
                <ProductPriceTotal>
                  {formatPrice(product.price * product.quantity)}
                </ProductPriceTotal>
              </Table.Td>
              <Table.Td>
                <TrashImage
                  src={lixeira}
                  alt="lixeira"
                  onClick={() => deleteProduct(product.id)}
                />
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <EmptyCart> carrinho vazio</EmptyCart>
        )}
      </Table.Body>
    </Table.Root>
  );
}
