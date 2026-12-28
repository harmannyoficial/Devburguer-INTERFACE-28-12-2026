import styled from 'styled-components';
import { Link } from 'react-router-dom';

import CapaCardapio from '../../assets/capa-cardapio.svg';
import Background from '../../assets/rigth-fundo.svg';

export const Container = styled.div`
  position: relative;
  isolation: isolate;
  background-color: ${(props) => props.theme.white};

  &::before {
    content: '';
    position: absolute;
    top: 480px;
    left: 0;
    right: 0;
    bottom: 0;

    background-image:
      linear-gradient(rgba(255, 255, 255, 0.58), rgba(255, 255, 255, 0.88)),
      url('${Background}');

    background-repeat: repeat, repeat;
    background-size: auto, auto;
    background-position:
      center top,
      center top;

    z-index: 0;
    pointer-events: none;
  }
`;

export const Banner = styled.div`
  background-color: #000;
  background-image: url('${CapaCardapio}');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;

  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 480px;

  position: relative;
  z-index: 1;

  h2 {
    font-family: ${(props) => props.theme.roadRageFont};
    font-size: 80px;
    line-height: 65px;
    color: ${(props) => props.theme.white};
    position: absolute;
    right: 20%;
    top: 20%;

    span {
      display: block;
      color: ${(props) => props.theme.white};
      font-size: 20px;
    }
  }
`;
export const ButtonVoltar = styled.button`
  position: isolate;
  margin-left: 80%;
  margin-top: 20%;

  border: none;
  font-size: 50px;
  font-family: ${(props) => props.theme.roadRageFont};
  color: ${(props) => props.theme.white};

  background: transparent;
  border: none;
  box-shadow: none;

  span {
    font-size: 20px;
  }

  &:hover {
    color: #ca87db;
  }
  cursor: pointer;
`;

export const CategoryMenu = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  gap: 50px;
  font-size: 20px;
  z-index: 1;
  line-height: 20px;
  margin-top: 20px;
`;

export const CategoryButton = styled(Link)`
  background: none;
  text-decoration: none;
  margin: 10px;
  color: ${(props) => (props.$isActiveCategory ? '#aa38c6' : 'rgb(102, 100, 103)')};
  font-weight: bold;

  border: none;
  border-bottom: ${(props) =>
    props.$isActiveCategory && `3px solid ${props.theme.purple}`};
  cursor: pointer;

  &:hover {
    color: ${(props) => props.theme.purple};
  }
`;

export const ProductsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 120px 40px;
  padding: 80px 40px 40px;
  justify-content: center;
  max-width: 1280px;
  width: 100%;
  box-sizing: border-box;
  margin: 0 auto;

  position: relative;
  z-index: 1;
`;
