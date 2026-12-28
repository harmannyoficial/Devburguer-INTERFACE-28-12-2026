import { Outlet, Navigate } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext';
import { SideMenu } from '../../containers';
import { Container } from './styles';

export function AdminLayout() {
  const { userInfo } = useUser();

  if (userInfo?.admin === true) {
    return (
      <Container>
        <SideMenu />
        <main>
          <section>
            <Outlet />
          </section>
        </main>
      </Container>
    );
  }

  return <Navigate to="/login" replace />;
}
