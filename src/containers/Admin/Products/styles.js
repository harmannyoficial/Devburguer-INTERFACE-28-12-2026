import styled from 'styled-components';

export const Container = styled.div``;

export const Productimage = styled.img`
  height: 80px;
  padding: 12px;
  object-fit: cover;
`;

export const EditButton = styled.div`
  border: 0;
  background-color: ${(props) => props.theme.darkWhite};
  width: 32px;
  height: 32px;
  border-radius: 8px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    height: 18px;
    width: 18px;
  }

  &:hover {
    background-color: ${(props) => props.theme.purple};
    svg {
      fill: ${(props) => props.theme.white};
    }
  }
`;
