import styled from 'styled-components';

export const Container = styled.div`
  .carousel-item {
    padding-right: 25px; //botao de compra carrinho
    margin-bottom: 25px;
    height: 20vh;
  }

  .swiper {
    overflow: visible;
  }
  overflow: hidden;
  height: 100vh;
`;

export const Title = styled.h2`
  font-size: 32px;
  font-weight: 600;
  color: ${(props) => props.theme.gren};
  padding-bottom: 12px;
  position: relative;
  text-align: center;
  margin: 40px 0 100px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.gren};
    left: 48%;
  }
`;
export const Carousel = styled.div``;

export const SwiperSlide = styled.div``;

export const ContainerItem = styled.div`
  background: url('${(props) => props.$imgUrl}') no-repeat;
  background-position: center;
  background-size: cover;

  //imagem flutuante nao mudou nada quando comentei
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 10px;
  width: 100%;
  height: 100%;
  overflow: visible;

  p {
    background-color: hsla(0, 50%, 1%, 0.6);
    padding: 5px 16px;
    border-radius: 50px;
    box-sizing: border-box;

    text-align: center;
    white-space: normal;
    font-size: 14px;
    font-weight: bold;
    color: ${(props) => props.theme.white};

    margin: 0;
    max-width: 90%;

    word-break: break-word;
    position: absolute;
    left: 10px;
    bottom: 4vw;
  }
`;
