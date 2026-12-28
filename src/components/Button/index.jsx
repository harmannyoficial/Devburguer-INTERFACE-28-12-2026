/* Quando exportar sem default é 
necessário importar com chaves,
como no exemplo acima : */

import { ContainerButton } from './styles.js';
import PropTypes from 'prop-types';

export function Button({ children, ...props }) {
  return <ContainerButton {...props}>{children}</ContainerButton>;
}

Button.propTypes = {
  children: PropTypes.string,
};
/* propTypes é um aviso 
para informar o que esta 
travegando dentro do children
como string , number ou boolean
 */
