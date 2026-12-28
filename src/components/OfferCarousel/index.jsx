import { useEffect, useState, useRef } from 'react';
import { Swiper as Carousel, SwiperSlide } from 'swiper/react';

import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';

import { api } from '../../services/api.js';
import { Container, Title } from './styles';
import { CardProduct } from '../CardProduct';

export function OfferCarousel() {
  const [offers, setOffers] = useState([]);
  const swiperRef = useRef(null);

  useEffect(() => {
    //chamado da api para categoria

    async function loadProducts() {
      const { data } = await api.get('/products');
      const onlyOffers = data.filter((product) => product.offer); //fitra os produtos em oferta

      setOffers(onlyOffers);
    }

    loadProducts();
  }, []);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.loopDestroy();
      swiperRef.current.loopCreate();
      swiperRef.current.update();
      swiperRef.current.navigation.update();
    }
  }, [offers]);

  const breakpoints = {
    0: { slidesPerView: 2 },
    690: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
    3000: { slidesPerView: 4 },
  };

  return (
    <Container>
      <Title>Ofertas do Dia</Title>

      <Carousel
        modules={[Navigation]}
        navigation
        observer={true}
        observeParents={true}
        breakpoints={breakpoints}
        loop={true}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {offers.map((product) => (
          <SwiperSlide key={product.id} className="carousel-item">
            <CardProduct product={product} />
          </SwiperSlide>
        ))}
      </Carousel>
    </Container>
  );
}
