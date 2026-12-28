import { navLink } from './navLinks';
import logopequeno from '../../assets/logo-pequeno.svg';
import { SignOutIcon } from '@phosphor-icons/react';
import { Container, Footer, NavLinkContainer, NavLink } from './styles';
import { useUser } from '../../hooks/UserContext';
import { useResolvedPath } from 'react-router-dom';

export function SideMenu() {
  const { logout } = useUser();
  const { pathname } = useResolvedPath();

  return (
    <Container>
      <img src={logopequeno} alt="logo-pequenoSideMenu" />
      <NavLinkContainer>
        {navLink.map((link) => (
          <NavLink
            key={link.id}
            to={link.path}
            $isActive={pathname === link.path}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </NavLinkContainer>

      <Footer>
        <NavLink to="/login" onClick={logout}>
          <SignOutIcon />
          <span>sair</span>
        </NavLink>
      </Footer>
    </Container>
  );
}
