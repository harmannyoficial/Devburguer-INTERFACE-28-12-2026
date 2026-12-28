import styled from 'styled-components';
import capaHome from '../../assets/capa-home.svg';
import Background from '../../assets/rigth-fundo.svg';

export const Banner = styled.div`
  background: url('${capaHome}');
  background-size: cover;
  background-position: center;
  height: 480px;

  h1 {
    font-family: ${(props) => props.theme.roadRageFont};
    font-size: 80px;
    color: ${(props) => props.theme.white};
    position: absolute;
    right: 20%;
    top: 20%;
  }
`;
export const Container = styled.section`
  background:
    linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)),
    url('${Background}');
  min-height: 500px;
`;
export const Content = styled.div`
  padding-bottom: 70px;
`;
