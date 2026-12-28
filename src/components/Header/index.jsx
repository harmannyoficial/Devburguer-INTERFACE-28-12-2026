import { Link } from 'react-router-dom';

import {
  Option,
  Profiler,
  Container,
  HeaderLink,
  LinkContainer,
  Logout,
  Navigation,
  Contente,
} from './styles';

import {
  ShoppingCart,
  UserCircle,
  HorseIcon,
  HeartIcon,
  CubeIcon,
} from '@phosphor-icons/react';

import { useNavigate, useResolvedPath } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext';

export function Header() {
  const navigate = useNavigate();
  const { pathname } = useResolvedPath();
  const { logout, userInfo } = useUser();
  console.log(pathname);

  function logoutUser() {
    //limpar e sair  limpa tokem do usuario
    navigate('/login');
    logout();
  }
  return (
    <Container>
      <Contente>
        <Navigation>
          <div>
            <HeaderLink to="/" $isActive={pathname === '/'}>
              Home
            </HeaderLink>
            <hr />
            <HeaderLink to="/cardapio" $isActive={pathname === '/cardapio'}>
              Cardápio
            </HeaderLink>
          </div>
        </Navigation>

        <Option>
          <Profiler>
            <UserCircle color="black" size={24} />
            <div>
              <p>
                Olá, <span>{userInfo.name}</span>
              </p>
              <Logout onClick={logoutUser}>Sair</Logout>
            </div>
          </Profiler>

          <LinkContainer>
            <ShoppingCart color="#fff" size={24} />
            <HeaderLink to="/carrinho">Carrinho</HeaderLink>
          </LinkContainer>
        </Option>
      </Contente>
    </Container>
  );
}
