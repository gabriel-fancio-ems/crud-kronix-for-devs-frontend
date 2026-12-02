import { Navigate, Route, Routes } from 'react-router-dom';
import LoginScreen from '../components/LoginScreen';
import AuthenticatedLayout from '../layouts/AuthenticatedLayout';
import AttachmentsPage from '../pages/AttachmentsPage';
import EquipmentsPage from '../pages/EquipmentsPage';
import FileGenerationPage from '../pages/FileGenerationPage';
import MedicinesPage from '../pages/MedicinesPage';
import OperationCentersPage from '../pages/OperationCentersPage';
import OperationPage from '../pages/OperationPage';
import { DEFAULT_PRIVATE_ROUTE, ROUTES } from './paths';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

// Árvore de rotas da aplicação. Recebe os dados de sessão já resolvidos e
// apenas decide qual tela renderizar; não guarda estado próprio.
function AppRoutes({ session }) {
  const { isAuthenticated, authToken, userEmail, userName, login, logout } = session;

  return (
    <Routes>
      <Route element={<PublicRoute isAuthenticated={isAuthenticated} />}>
        <Route path={ROUTES.LOGIN} element={<LoginScreen onLogin={login} />} />
      </Route>

      <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
        <Route
          element={
            <AuthenticatedLayout userEmail={userEmail} userName={userName} onLogout={logout} />
          }
        >
          <Route index element={<Navigate to={DEFAULT_PRIVATE_ROUTE} replace />} />
          <Route path={ROUTES.MEDICINES} element={<MedicinesPage token={authToken} />} />
          <Route
            path={ROUTES.OPERATION_CENTERS}
            element={<OperationCentersPage token={authToken} />}
          />
          <Route path={ROUTES.OPERATIONS} element={<OperationPage token={authToken} />} />
          <Route path={ROUTES.EQUIPMENTS} element={<EquipmentsPage token={authToken} />} />
          <Route path={ROUTES.ATTACHMENTS} element={<AttachmentsPage token={authToken} />} />
          <Route path={ROUTES.FILE_GENERATION} element={<FileGenerationPage />} />
          <Route path="*" element={<Navigate to={DEFAULT_PRIVATE_ROUTE} replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
