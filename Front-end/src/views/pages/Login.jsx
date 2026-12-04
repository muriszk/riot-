import { Link, Navigate } from 'react-router-dom'
import { useLoginViewModel } from '../../viewmodels/useLoginViewModel.js'
import { AuthShell } from '../components/AuthShell.jsx'

export function Login() {
  const {
    isAuthenticated,
    identity,
    setIdentity,
    password,
    setPassword,
    showPassword,
    togglePassword,
    error,
    submitting,
    handleSubmit,
  } = useLoginViewModel()

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  return (
    <AuthShell
      kicker="SECURE UPLINK // 01"
      title={
        <>
          ENTRE NA
          <br />
          FREQUÊNCIA
        </>
      }
      copy="O arquivo secreto de reviews cyberpunk. Autentique seu codinome para acessar a dashboard, o catálogo e o feed da rede."
    >
      <div className="auth-form-head">
        <p className="eyebrow" style={{ color: 'var(--acid)' }}>
          SECURE UPLINK // 01
        </p>
        <h2>ENTRAR NO SISTEMA</h2>
        <p className="auth-form-sub">Autentique seu codinome para acessar o arquivo.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field-label">CODINOME OU E-MAIL</span>
          <input
            type="text"
            value={identity}
            onChange={(event) => setIdentity(event.target.value)}
            autoComplete="username"
            placeholder="ex: chrome_ghost"
            required
          />
        </label>

        <label className="field">
          <span className="field-label">SENHA</span>
          <span className="password-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="••••••••••••"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={togglePassword}
            >
              {showPassword ? 'OCULTAR' : 'VER'}
            </button>
          </span>
        </label>

        {error ? (
          <p className="form-error" role="alert">
            <span aria-hidden="true">▲</span> {error}
          </p>
        ) : null}

        <button type="submit" className="btn btn-solid btn-acid" disabled={submitting}>
          {submitting ? 'CONECTANDO...' : 'ESTABELECER CONEXÃO →'}
        </button>
      </form>

      <div className="auth-actions">
        <Link to="/cadastro" className="text-link">
          NOVO ACESSO / CADASTRO →
        </Link>
      </div>

      <div className="auth-note">
        <span className="mono-note">ARQUIVO LOCAL</span>
        <p>
          Nenhuma conta ou obra é pré-carregada. Crie seu acesso para iniciar o
          arquivo.
        </p>
      </div>

      <div className="auth-hud">
        <span>01</span>
        <span className="auth-hud-line" />
        <span>IDENTITY CHECK</span>
        <span className="auth-hud-line" />
        <span>02</span>
      </div>
    </AuthShell>
  )
}
