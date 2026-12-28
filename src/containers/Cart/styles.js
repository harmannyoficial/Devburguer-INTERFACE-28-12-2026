import styled from 'styled-components';
import backgroundfudo from '../../assets/fundo-pequeno.svg';
import Background from '../../assets/rigth-fundo.svg';

export const Container = styled.div`
  width: 100%;
  background:
    linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)),
    url('${Background}');
  min-height: 100vh;
`;
export const Banner = styled.div`
  background: url('${backgroundfudo}');
  background-size: cover;
  background-color: #1f1f1f;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 180px;

  img {
    height: 130px;
  }
`;
export const Title = styled.h1`
  font-size: 32px;
  font-weight: 800;
  padding-bottom: 12px;
  color: ${(props) => props.theme.gren};
  text-align: center;
  position: relative;

  &::after {
    position: absolute;
    bottom: 0;
    left: calc(50% + -28px);
    content: '';
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.gren};
  }
`;
export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 30%;
  gap: 40px;
  width: 100%;
  max-width: 1280px;
  padding: 05%;
  margin: 0 auto;
`;
/* export const CartItems = styled.div``;
export const CartResume = styled.div``; */
