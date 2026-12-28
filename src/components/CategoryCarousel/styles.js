import styled from 'styled-components';
import { Link } from 'react-router-dom';
export const Container = styled.div`
  .carousel-item {
    padding-right: 25px;
    cursor: grab;
  }
`;

export const Title = styled.h2`
  font-size: 32px;
  font-weight: 600;
  color: ${(props) => props.theme.purple};
  padding-bottom: 12px;
  position: relative;
  text-align: center;
  margin-bottom: 80px;
  position: relative;
  top: 30px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.purple};
    left: 48%;
  }
`;
export const Carousel = styled.div``;

export const ContainerItem = styled.div`
  background: url('${(props) => props.$imgUrl}') no-repeat;
  background-position: center;
  background-size: cover;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 10px;
  width: 95%;
  height: 300px;
  border-radius: 15px;
  overflow: visible;
`;

export const CategoryButton = styled(Link)`
  background-color: hsla(0, 50%, 1%, 0.6);
  padding: 5px 16px;
  border-radius: 50px;
  box-sizing: border-box;

  text-align: center;
  white-space: normal;
  font-size: 20px;
  color: ${(props) => props.theme.white};
  letter-spacing: 01px;
  text-decoration: none;

  margin: 0;
  max-width: 90%;

  word-break: break-word;
  position: absolute;
  left: 10px;
  bottom: 6vw;

  &:hover {
    background-color: ${(props) => props.theme.purple};
  }
`;
