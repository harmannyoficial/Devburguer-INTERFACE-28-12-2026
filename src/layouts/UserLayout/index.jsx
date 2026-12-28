/* Outlet é uma ferramenta para controlar quais 
rotas iram receber determinado acesso ou funções ou 
 aquivos componentes.

para ser enviados para o routes aquivo 
 */

import { Outlet } from 'react-router-dom';
import { Footer, Header } from '../../components';

export function UserLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
