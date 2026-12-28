import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Swiper as Carousel, SwiperSlide as CarouselItem } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';

import { api } from '../../services/api.js';
import { Container, Title, ContainerItem, CategoryButton } from './styles';

export function CategorysCarousel() {
  const [categories, setCategories] = useState([]);

  const navigate = useNavigate();
  const { search } = useLocation();

  const queryParams = new URLSearchParams(search);

  const [activeCategory, setactiveCategory] = useState(() => {
    const categoryId = +queryParams.get('categoria');

    if (categoryId) {
      return categoryId;
    }

    return 0;
  });

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get('/categories');
      setCategories(data);
    }

    loadCategories();
  }, []);

  useEffect(() => {
    const categoryId = +queryParams.get('categoria');
    setactiveCategory(categoryId || 0);
  }, [search]);

  const breakpoints = {
    0: { slidesPerView: 2 },
    690: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
    3000: { slidesPerView: 4 },
  };

  return (
    <Container>
      <Title>Categorias</Title>

      <Carousel
        modules={[Navigation]}
        navigation
        observer={true}
        observeParents={true}
        breakpoints={breakpoints}
        loop={true}
      >
        {categories.map((category) => (
          <CarouselItem key={category.id} className="carousel-item">
            <ContainerItem $imgUrl={category.url} alt={category.name}>
              <CategoryButton
                $isActiveCategory={category.id === activeCategory}
                onClick={() => {
                  navigate({
                    pathname: '/cardapio',
                    search: `?categoria=${category.id}`,
                  });
                }}
              >
                {category.name}
              </CategoryButton>
            </ContainerItem>
          </CarouselItem>
        ))}
      </Carousel>
    </Container>
  );
}
