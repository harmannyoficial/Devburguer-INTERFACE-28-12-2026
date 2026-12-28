import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { CheckCircleIcon, Pencil, XCircleIcon } from '@phosphor-icons/react';
import { Container, Productimage, EditButton } from './styles';
import { formatPrice } from '../../../utils/FormatPrice';
import { useNavigate } from 'react-router-dom';

export function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/products');

      setProducts(data);
    }

    loadProducts();
  }, []);

  function isOffer(offer) {
    if (offer) {
      return <CheckCircleIcon color="#61a120" size="28" />;
    } else {
      return <XCircleIcon color="#ff3205" size="28" />;
    }
  }

  function editProduct(product) {
    navigate('/admin/editar-novo-produto', { state: product });
  }

  return (
    <Container>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Nome</TableCell>
              <TableCell align="center">Preço</TableCell>
              <TableCell align="center">Produto em Oferta</TableCell>
              <TableCell align="center">imagem do Produto</TableCell>
              <TableCell align="center">editar Produto</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((products) => (
              <TableRow
                key={products.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {products.name}
                </TableCell>
                <TableCell align="center">
                  {formatPrice(products.price)}
                </TableCell>
                <TableCell align="center">{isOffer(products.offer)}</TableCell>
                <TableCell align="center">
                  <Productimage src={products.url} />
                </TableCell>

                <TableCell align="center">
                  <EditButton onClick={() => editProduct(products)}>
                    <Pencil />
                  </EditButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
