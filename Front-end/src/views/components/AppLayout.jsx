import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAppLayoutViewModel } from '../../viewmodels/useAppLayoutViewModel.js'

function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <span className="brand-word">
        NEO<span className="brand-slash">/</span>NOIR
      </span>
    </span>
  )
}

export function AppLayout() {
  const { user, open, navItems, toggleMenu, handleLogout } = useAppLayoutViewModel()

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/home" className="brand-link" aria-label="NEO/NOIR — início">
            <Brand />
          </NavLink>

          <nav className="main-nav" aria-label="Navegação principal">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span className="nav-index">{item.index}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <span className="user-chip" title={user?.email}>
              <span className="user-status" aria-hidden="true" />
              @{user?.codename}
            </span>
            <button type="button" className="btn-logout" onClick={handleLogout}>
              SAIR ↗
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={toggleMenu}
            >
              {open ? 'FECHAR ×' : 'MENU ≡'}
            </button>
          </div>
        </div>

        {open ? (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span className="nav-index">{item.index}</span>
                {item.label}
              </NavLink>
            ))}
            <button type="button" className="btn-logout mobile-logout" onClick={handleLogout}>
              SAIR ↗
            </button>
          </nav>
        ) : null}
      </header>

      <span className="edge-label edge-label-left" aria-hidden="true">
        NEO/NOIR // ARCHIVE SYSTEM // 2077
      </span>
      <span className="edge-label edge-label-right" aria-hidden="true">
        REVIEWS · ANIME · FILME · JOGO
      </span>

      <main id="main-content" className="app-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <span>NEO/NOIR © 2077 — ARQUIVO NÃO OFICIAL</span>
        <span>ANIME · FILME · JOGO</span>
        <span>SIGNAL STABLE // 98.4%</span>
      </footer>
    </div>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
