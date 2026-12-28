import styled from 'styled-components';
import BackgroundImage from '../../assets/lefth-fundo.svg';
import Background from '../../assets/rigth-fundo.svg';
import { Link as ReactLink } from 'react-router-dom';

export const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
`;

export const LeftContainer = styled.div`
  background: url('${BackgroundImage}');
  background-size: cover;
  background-position: center;

  height: 100%;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 80%;
  }
`;

export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;

  height: 100%;
  width: 100%;

  background: url('${Background}');
  background-size: cover;

  background-color: #414141;

  p {
    color: ${(props) => props.theme.white};
    font-size: 18px;
    font-weight: 600;
    a {
      text-decoration: underline;
      &:hover {
        color: ${(props) => props.theme.purple};
        background: transparent;
      }
    }
  }
`;

export const Title = styled.h2`
  font-family: ${(props) => props.theme.roadRageFont};
  font-size: 40px;
  color: ${(props) => props.theme.white};

  span {
    font-family: ${(props) => props.theme.roadRageFont};
    color: ${(props) => props.theme.purple};
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  width: 100%;
  max-width: 400px;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;

  input {
    width: 100%;
    border: none;
    height: 52px;
    border-radius: 5px;
    padding: 0 16px;
  }
  label {
    font-size: 14px;
    font-weight: 500;
  }

  p {
    font-size: 10px;
    line-height: 80%;
    color: #650606dd;
    height: 10px;
  }
`;

export const Link = styled(ReactLink)`
  text-decoration: none;
  color: ${(props) => props.theme.white};
`;
