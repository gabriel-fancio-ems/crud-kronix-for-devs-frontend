import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from './paths';

// Guarda das rotas autenticadas: sem sessão válida, redireciona para o login.
function ProtectedRoute({ isAuthenticated }) {
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
}

export default ProtectedRoute;
