import { useEffect, useState } from 'react';
import {
  Banner,
  Container,
  ProductsContainer,
  CategoryMenu,
  CategoryButton,
  ButtonVoltar,
} from './styles';

import { api } from '../../services/api';
import { CardProduct } from '../../components/CardProduct';
import { useLocation, useNavigate } from 'react-router-dom';

export function Menu() {
  const [categories, setCategories] = useState([]); //traz as informaçoes do fronte
  const [products, setProducts] = useState([]);
  const [filterProducts, setfilterProducts] = useState([]);

  const navigate = useNavigate(); //nageva por paginas e conecta botoes ou qualquer coisa

  const { search } = useLocation(); //search é uma opção do front

  const queryParams = new URLSearchParams(search); // verificação para saber em qual pagina rodar

  const [activeCategory, setactiveCategory] = useState(() => {
    //compartilha informções para outro componente
    const categoryId = +queryParams.get('categoria');

    if (categoryId) {
      return categoryId;
    }

    return 0;
  });

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get('/categories');

      const newCategorias = [{ id: 0, name: 'todas' }, ...data];

      setCategories(newCategorias);
    }

    async function loadProducts() {
      const { data } = await api.get('/products');

      setProducts(data);
    }

    loadCategories();
    loadProducts();
  }, []);

  useEffect(() => {
    const categoryId = +queryParams.get('categoria');
    setactiveCategory(categoryId || 0);
  }, [search]);

  useEffect(() => {
    if (activeCategory === 0) {
      setfilterProducts(products);
    } else {
      const newFilterProducts = products.filter(
        (product) => product.category_id === activeCategory,
      );

      setfilterProducts(newFilterProducts);
    }
  }, [products, activeCategory]);

  return (
    <Container>
      <Banner>
        <h2>
          O MELHOR <br />
          HARBURGUER
          <br /> ESTÁ AQUI
          <span>Esse cardápio está irresistível</span>
        </h2>
        <ButtonVoltar
          $isvoltar
          onClick={() => {
            navigate('/');
          }}
        >
          <span>←</span> Voltar
        </ButtonVoltar>
      </Banner>

      <CategoryMenu>
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            $isActiveCategory={category.id === activeCategory}
            onClick={() => {
              navigate(
                {
                  pathname: '/cardapio',
                  search: `?categoria=${category.id}`,
                },
                { replace: true },
              );
            }}
          >
            {category.name}
          </CategoryButton>
        ))}
      </CategoryMenu>

      <ProductsContainer>
        {filterProducts.map((product) => (
          <CardProduct product={product} key={product.id} />
        ))}
      </ProductsContainer>
    </Container>
  );
}
