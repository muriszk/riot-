import { Link } from 'react-router-dom'
import { COVER_PRESETS } from '../../models/domain.js'

export function AuthShell({ kicker, title, copy, children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-visual">
        <img
          className="auth-visual-img"
          src={COVER_PRESETS[0].url}
          alt=""
          aria-hidden="true"
        />
        <div className="auth-visual-veil" aria-hidden="true" />
        <div className="auth-visual-content">
          <Link to="/login" className="brand brand-auth" aria-label="NEO/NOIR">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span className="brand-word">
              NEO<span className="brand-slash">/</span>NOIR
            </span>
          </Link>

          <div className="auth-visual-copy">
            <p className="eyebrow" style={{ color: 'var(--acid)' }}>
              ▲ SYS.AUTH // GATEWAY 09
            </p>
            <p className="auth-visual-kicker">{kicker}</p>
            <h1>{title}</h1>
            <p className="auth-visual-copy-text">{copy}</p>
          </div>

          <div className="auth-visual-footer">
            <span>AUTH PROTOCOL // v2.077</span>
            <span className="auth-visual-dot">●</span>
            <span>NIGHT CITY / 2077</span>
          </div>
        </div>
        <span className="auth-vertical" aria-hidden="true">
          NEURAL ACCESS TERMINAL — SECTOR 07
        </span>
      </aside>

      <section className="auth-terminal">
        <div className="auth-terminal-inner">{children}</div>
        <p className="auth-terminal-footer">
          <span>▲ CONEXÃO CRIPTOGRAFADA</span>
          <span>LOCAL SESSION / ENCRYPTED</span>
        </p>
      </section>
    </div>
  )
}
