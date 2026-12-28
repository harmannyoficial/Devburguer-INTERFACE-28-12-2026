/* CSS baseado no exemplo oficial do Stripe, escrito em styled-components
   (mesmo padrão dos outros componentes do projeto). */
import styled from 'styled-components';

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: ${(props) => props.theme.white};
`;

export const Form = styled.form`
  width: 30vw;
  min-width: 500px;
  align-self: center;
  background-color: ${(props) => props.theme.white};
  box-shadow:
    0px 0px 0px 0.5px rgba(50, 50, 93, 0.1),
    0px 2px 5px 0px rgba(50, 50, 93, 0.1),
    0px 1px 1.5px 0px rgba(0, 0, 0, 0.07);
  border-radius: 7px;
  padding: 40px;

  #payment-element {
    margin-bottom: 24px;
  }

  @media only screen and (max-width: 600px) {
    width: 80vw;
    min-width: initial;
    padding: 24px;
  }
`;

export const SubmitButton = styled.button`
  background: #5469d4;
  font-family: Arial, sans-serif;
  color: ${(props) => props.theme.white};
  border-radius: 4px;
  border: 0;
  padding: 12px 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: block;
  transition: all 0.2s ease;
  box-shadow: 0px 4px 5.5px 0px rgba(0, 0, 0, 0.07);
  width: 100%;

  &:hover {
    filter: contrast(115%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const ErrorMessage = styled.div`
  color: rgb(105, 115, 134);
  font-size: 16px;
  line-height: 20px;
  padding-top: 12px;
  text-align: center;
`;

export const Annotation = styled.p`
  color: rgb(105, 115, 134);
  font-size: 12px;
  line-height: 16px;
  padding-top: 16px;
  text-align: center;

  a {
    color: #5469d4;
  }
`;
