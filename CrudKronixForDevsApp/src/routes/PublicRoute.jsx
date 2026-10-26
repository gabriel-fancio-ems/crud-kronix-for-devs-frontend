import { Navigate, Outlet } from 'react-router-dom';
import { DEFAULT_PRIVATE_ROUTE } from './paths';

// Guarda das rotas públicas (ex.: login): usuário já autenticado é enviado
// direto para a área interna.
function PublicRoute({ isAuthenticated }) {
  return isAuthenticated ? <Navigate to={DEFAULT_PRIVATE_ROUTE} replace /> : <Outlet />;
}

export default PublicRoute;
