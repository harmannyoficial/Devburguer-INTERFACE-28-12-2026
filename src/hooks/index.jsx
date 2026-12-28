/* INDEX .JSX - RESPONSAVEL POR ENVIAR POR ENVOLVER TODO O MAIN 
SEMPRE IMPORTAR O COMPONENTE CRIADO PARA PODER USA-LO  */

import { CartProvider } from './CartContext';
import { UserProvider } from './UserContext';

const AppProvider = ({ children }) => {
  return (
    <UserProvider>
      <CartProvider> {children}</CartProvider>
    </UserProvider>
  );
};

export default AppProvider;
