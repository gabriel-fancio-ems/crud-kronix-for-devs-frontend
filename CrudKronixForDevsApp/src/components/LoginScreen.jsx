import { useState } from 'react'
import { login } from '../services/api'
import { getErrorMessage } from '../utils/errors'
import { formatExpiresAtUtc } from '../utils/tokenExpiry'

function getResponsePayload(session) {
  return session?.data && typeof session.data === 'object'
    ? session.data
    : session
}

function getToken(session) {
  if (typeof session === 'string') return session
  const payload = getResponsePayload(session)
  return (
    payload?.accessToken ||
    payload?.AccessToken ||
    payload?.token ||
    payload?.Token ||
    payload?.jwt ||
    payload?.Jwt ||
    ''
  )
}

// Tela responsável por coletar as credenciais, chamar a API e comunicar ao
// componente raiz quando a autenticação for concluída com sucesso.
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Interrompe o envio HTML padrão, solicita autenticação e atualiza o estado
  // visual de carregamento/erro durante a chamada assíncrona.
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const session = await login(email, password)
      const token = getToken(session)
      if (typeof token !== 'string' || !token.trim()) {
        throw new Error('A resposta da API não incluiu um token de acesso.')
      }
      const payload = getResponsePayload(session)
      const responseTokenType = payload?.tokenType ?? payload?.TokenType
      const tokenType = responseTokenType ?? 'Bearer'
      if (typeof tokenType !== 'string' || !tokenType.trim()) {
        throw new Error('A resposta da API não incluiu o tipo do token.')
      }
      const expiresAt =
        payload?.expiresAt ??
        payload?.ExpiresAt ??
        payload?.expiresAtUtc ??
        payload?.ExpiresAtUtc ??
        session?.expiresAt ??
        session?.ExpiresAt ??
        session?.expiresAtUtc ??
        session?.ExpiresAtUtc
      const responseEmail = payload?.email ?? payload?.Email
      const responseName = payload?.name ?? payload?.Name
      const userEmail =
        typeof responseEmail === 'string' && responseEmail.trim()
          ? responseEmail
          : email
      const userName = typeof responseName === 'string' ? responseName : ''
      onLogin(
        token.trim(),
        tokenType.trim(),
        userEmail,
        userName,
        formatExpiresAtUtc(expiresAt),
      )
    } catch (loginError) {
      setError(getErrorMessage(loginError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand brand-login">
          <span className="brand-mark">GRUPO EMS</span>
          <span className="brand-caption">FARMACÊUTICA</span>
        </div>
        <p className="eyebrow">ÁREA RESTRITA</p>
        <h1>Acesse sua conta</h1>
        <p className="login-description">
          Entre para gerenciar o catálogo de medicamentos.
        </p>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label className="field">
          <span>Senha</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p className="message message-error">{error}</p>}
        <button className="button button-primary login-button" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  )
}

export default LoginScreen
