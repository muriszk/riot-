import { Link, Navigate } from 'react-router-dom'
import { useCadastroViewModel } from '../../viewmodels/useCadastroViewModel.js'
import { AuthShell } from '../components/AuthShell.jsx'

export function Cadastro() {
  const {
    isAuthenticated,
    form,
    showPassword,
    togglePassword,
    error,
    submitting,
    update,
    handleSubmit,
  } = useCadastroViewModel()

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  return (
    <AuthShell
      kicker="NEW IDENTITY // 02"
      title={
        <>
          CRIE SEU
          <br />
          CODINOME
        </>
      }
      copy="Registre uma nova identidade na rede. Seus dados ficam no terminal local — sem servidores, sem rastros."
    >
      <div className="auth-form-head">
        <p className="eyebrow" style={{ color: 'var(--magenta)' }}>
          NEW IDENTITY // 02
        </p>
        <h2>CRIAR ACESSO</h2>
        <p className="auth-form-sub">Preencha os campos para registrar uma nova identidade.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field-label">CODINOME</span>
          <input
            type="text"
            value={form.codename}
            onChange={update('codename')}
            autoComplete="username"
            placeholder="ex: chrome_ghost"
            required
          />
        </label>

        <label className="field">
          <span className="field-label">E-MAIL</span>
          <input
            type="email"
            value={form.email}
            onChange={update('email')}
            autoComplete="email"
            placeholder="voce@nightcity.net"
            required
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field-label">SENHA</span>
            <span className="password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={update('password')}
                autoComplete="new-password"
                placeholder="mín. 6 caracteres"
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

          <label className="field">
            <span className="field-label">CONFIRMAR SENHA</span>
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.confirm}
              onChange={update('confirm')}
              autoComplete="new-password"
              placeholder="repita a senha"
              required
            />
          </label>
        </div>

        {error ? (
          <p className="form-error" role="alert">
            <span aria-hidden="true">▲</span> {error}
          </p>
        ) : null}

        <button type="submit" className="btn btn-solid btn-magenta" disabled={submitting}>
          {submitting ? 'REGISTRANDO...' : 'REGISTRAR IDENTIDADE →'}
        </button>
      </form>

      <div className="auth-actions">
        <Link to="/login" className="text-link">
          ← JÁ POSSUO ACESSO / LOGIN
        </Link>
      </div>

      <div className="auth-note">
        <span className="mono-note">NOTA</span>
        <p>
          A sessão é armazenada localmente no seu navegador via localStorage. Nenhum dado
          sai deste dispositivo.
        </p>
      </div>

      <div className="auth-hud">
        <span>01</span>
        <span className="auth-hud-line" />
        <span>IDENTITY CREATE</span>
        <span className="auth-hud-line" />
        <span>02</span>
      </div>
    </AuthShell>
  )
}
