import { useState } from 'react';
import { login } from '../services/api';
import * as ui from '../styles/ui';
import ThemeToggle from './ThemeToggle';
import { getErrorMessage } from '../utils/errors';
import { formatExpiresAtUtc } from '../utils/tokenExpiry';

function getResponsePayload(session) {
  return session?.data && typeof session.data === 'object' ? session.data : session;
}

function getToken(session) {
  if (typeof session === 'string') return session;
  const payload = getResponsePayload(session);
  return (
    payload?.accessToken ||
    payload?.AccessToken ||
    payload?.token ||
    payload?.Token ||
    payload?.jwt ||
    payload?.Jwt ||
    ''
  );
}

// Tela responsável por coletar as credenciais, chamar a API e comunicar ao
// componente raiz quando a autenticação for concluída com sucesso.
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Interrompe o envio HTML padrão, solicita autenticação e atualiza o estado
  // visual de carregamento/erro durante a chamada assíncrona.
  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const session = await login(email, password);
      const token = getToken(session);
      if (typeof token !== 'string' || !token.trim()) {
        throw new Error('A resposta da API não incluiu um token de acesso.');
      }
      const payload = getResponsePayload(session);
      const responseTokenType = payload?.tokenType ?? payload?.TokenType;
      const tokenType = responseTokenType ?? 'Bearer';
      if (typeof tokenType !== 'string' || !tokenType.trim()) {
        throw new Error('A resposta da API não incluiu o tipo do token.');
      }
      const expiresAt =
        payload?.expiresAt ??
        payload?.ExpiresAt ??
        payload?.expiresAtUtc ??
        payload?.ExpiresAtUtc ??
        session?.expiresAt ??
        session?.ExpiresAt ??
        session?.expiresAtUtc ??
        session?.ExpiresAtUtc;
      const responseEmail = payload?.email ?? payload?.Email;
      const responseName = payload?.name ?? payload?.Name;
      const userEmail =
        typeof responseEmail === 'string' && responseEmail.trim() ? responseEmail : email;
      const userName = typeof responseName === 'string' ? responseName : '';
      onLogin(token.trim(), tokenType.trim(), userEmail, userName, formatExpiresAtUtc(expiresAt));
    } catch (loginError) {
      setError(getErrorMessage(loginError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center p-6">
      <ThemeToggle className="absolute top-4 right-4 text-slate-500 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800" />
      <form
        className="w-full max-w-[405px] rounded-xl border border-slate-200 bg-white px-6 py-7 shadow-xl shadow-slate-900/5 md:p-8.5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30"
        onSubmit={handleSubmit}
      >
        <div className="mb-8 flex w-fit flex-col items-start leading-none">
          <span className="text-4xl font-black tracking-[-3px] text-brand-navy dark:text-brand-cyan">
            GRUPO EMS
          </span>
          <span className="mt-1 text-[8px] font-bold tracking-[1.8px] text-slate-500">
            FARMACÊUTICA
          </span>
        </div>
        <p className="mb-2 text-[10px] font-bold tracking-wider text-slate-900 dark:text-slate-300">
          ÁREA RESTRITA
        </p>
        <h1 className="text-[25px] leading-tight font-bold tracking-tight text-slate-800 dark:text-white">
          Acesse sua conta
        </h1>
        <p className="mt-2 mb-6 text-[13px] text-slate-500 dark:text-slate-400">
          Entre para gerenciar o catálogo de medicamentos.
        </p>
        <label className={ui.field}>
          <span>Email</span>
          <input
            type="email"
            className={ui.input}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label className={`${ui.field} mt-4`}>
          <span>Senha</span>
          <input
            type="password"
            className={ui.input}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p className={ui.messageError}>{error}</p>}
        <button className={`${ui.buttonPrimary} mt-5 w-full`} disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}

export default LoginScreen;
