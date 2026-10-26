import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_PRIVATE_ROUTE, ROUTES } from '../routes/paths';
import { isTokenExpired } from '../utils/tokenExpiry';

const AUTH_TOKEN_KEY = 'ems-crud-token';
const AUTH_TOKEN_TYPE_KEY = 'ems-crud-token-type';
const AUTH_EMAIL_KEY = 'ems-crud-email';
const AUTH_NAME_KEY = 'ems-crud-name';
const AUTH_EXPIRES_AT_UTC = 'ems-crud-token-expires-at-utc';

// Mantém o estado de autenticação (restaurado do localStorage) e expõe as
// ações de login/logout usadas pelas rotas.
export function useAuthSession() {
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
  function login(accessToken, accessTokenType, email, name, expiresAtUtc) {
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
    navigate(DEFAULT_PRIVATE_ROUTE, { replace: true });
  }

  // Encerra a sessão tanto no estado atual quanto no armazenamento local,
  // evitando que a próxima atualização restaure uma autenticação já encerrada.
  function logout() {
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
    navigate(ROUTES.LOGIN, { replace: true });
  }

  return {
    isAuthenticated,
    authToken: { accessToken: token, tokenType },
    userEmail,
    userName,
    login,
    logout,
  };
}
