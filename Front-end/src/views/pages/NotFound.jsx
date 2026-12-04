import { Link } from 'react-router-dom'
import { useNotFoundViewModel } from '../../viewmodels/useNotFoundViewModel.js'

export function NotFound() {
  const { isAuthenticated } = useNotFoundViewModel()

  return (
    <div className="not-found">
      <div className="not-found-inner">
        <p className="eyebrow" style={{ color: 'var(--crimson)' }}>
          ▲ ERROR 404 // SIGNAL LOST
        </p>
        <h1>ROTA NÃO ENCONTRADA</h1>
        <p>
          O endereço solicitado não existe no arquivo. Verifique o uplink ou retorne ao
          terminal principal.
        </p>
        <div className="not-found-actions">
          <Link
            to={isAuthenticated ? '/home' : '/login'}
            className="btn btn-solid btn-acid"
          >
            RETORNAR AO TERMINAL →
          </Link>
          <span className="mono-note">SYS.ERR / 0x404</span>
        </div>
      </div>
    </div>
  )
}
