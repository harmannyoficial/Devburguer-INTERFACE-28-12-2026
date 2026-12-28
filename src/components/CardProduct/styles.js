import styled from 'styled-components';

export const Container = styled.div`
  position: relative; /* referência para a imagem flutuante */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
  padding: 20px;
  border-radius: 30px;
  background-color: ${(props) => props.theme.white};
  width: 96%; //largura fundo imagens
  height: 120%; //altura fundo imagens
  cursor: grab;
  box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;

  div {
    width: 100%;
    height: 130px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  p {
    font-size: 18px;
    color: ${(props) => props.theme.orange};
    line-height: 20px;
    margin-top: 40px;
    font-weight: 700;
  }

  strong {
    font-size: 22px;
    color: ${(props) => props.theme.black};
    font-weight: 800;
    line-height: 30px;
  }
`;

export const CardImage = styled.img`
  /* imagem flutuante: mude width/height para o tamanho, top para a altura */
  position: absolute;
  top: -60px; /* mais negativo = imagem sobe mais */
  left: 50%;
  transform: translateX(-50%); /* centraliza no card */
  width: 130px;
  height: 110px;
  object-fit: contain; /* mostra o prato inteiro, sem cortar */
`;
