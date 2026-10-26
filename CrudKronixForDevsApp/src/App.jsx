import { useState } from 'react';
import { Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import AttachmentsPage from './pages/AttachmentsPage';
import FileGenerationPage from './pages/FileGenerationPage';
import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import MedicinesPage from './pages/MedicinesPage';
import OperationCentersPage from './pages/OperationCentersPage';
import { isTokenExpired } from './utils/tokenExpiry';
import './App.css';

const AUTH_TOKEN_KEY = 'ems-crud-token';
const AUTH_TOKEN_TYPE_KEY = 'ems-crud-token-type';
const AUTH_EMAIL_KEY = 'ems-crud-email';
const AUTH_NAME_KEY = 'ems-crud-name';
const AUTH_EXPIRES_AT_UTC = 'ems-crud-token-expires-at-utc';

function AuthenticatedLayout({ userEmail, userName, onLogout }) {
  return (
    <div className="app-shell">
      <Sidebar userEmail={userEmail} userName={userName} onLogout={onLogout} />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

// Componente raiz: mantém o estado de autenticação e define as rotas da
// aplicação, compartilhando os dados de sessão com as páginas protegidas.
function App() {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_TOKEN_KEY) || '');
  const [tokenType, setTokenType] = useState(
    () => localStorage.getItem(AUTH_TOKEN_TYPE_KEY) || 'Bearer'
  );
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem(AUTH_EMAIL_KEY) || '');
  const [userName, setUserName] = useState(() => localStorage.getItem(AUTH_NAME_KEY) || '');
  const [expiresDateToken, setExpiresDateToken] = useState(
    () => localStorage.getItem(AUTH_EXPIRES_AT_UTC) || ''
  );
  const isAuthenticated = Boolean(token) && !isTokenExpired(expiresDateToken);

  // Persiste a sessão depois do login e atualiza o estado React para trocar
  // imediatamente da tela de acesso para a área autenticada.
  function handleLogin(accessToken, accessTokenType, email, name, expiresAtUtc) {
    localStorage.setItem(AUTH_TOKEN_KEY, accessToken);
    localStorage.setItem(AUTH_TOKEN_TYPE_KEY, accessTokenType);
    localStorage.setItem(AUTH_EMAIL_KEY, email);
    localStorage.setItem(AUTH_NAME_KEY, name);
    localStorage.setItem(AUTH_EXPIRES_AT_UTC, expiresAtUtc);
    setToken(accessToken);
    setTokenType(accessTokenType);
    setUserEmail(email);
    setUserName(name);
    setExpiresDateToken(expiresAtUtc);
    navigate('/medicamentos', { replace: true });
  }

  // Encerra a sessão tanto no estado atual quanto no armazenamento local,
  // evitando que a próxima atualização restaure uma autenticação já encerrada.
  function handleLogout() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_TOKEN_TYPE_KEY);
    localStorage.removeItem(AUTH_EMAIL_KEY);
    localStorage.removeItem(AUTH_NAME_KEY);
    localStorage.removeItem(AUTH_EXPIRES_AT_UTC);
    setToken('');
    setTokenType('Bearer');
    setUserEmail('');
    setUserName('');
    setExpiresDateToken('');
    navigate('/login', { replace: true });
  }

  const authToken = { accessToken: token, tokenType };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/medicamentos" replace />
          ) : (
            <LoginScreen onLogin={handleLogin} />
          )
        }
      />
      <Route
        element={
          isAuthenticated ? (
            <AuthenticatedLayout
              userEmail={userEmail}
              userName={userName}
              onLogout={handleLogout}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Navigate to="/medicamentos" replace />} />
        <Route path="/medicamentos" element={<MedicinesPage token={authToken} />} />
        <Route path="/centros-operacao" element={<OperationCentersPage token={authToken} />} />
        <Route path="/anexos" element={<AttachmentsPage token={authToken} />} />
        <Route path="/arquivos" element={<FileGenerationPage />} />
        <Route path="*" element={<Navigate to="/medicamentos" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
