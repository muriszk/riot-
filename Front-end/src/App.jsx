import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuthViewModel } from './viewmodels/AuthViewModel.jsx'
import { AppLayout, ScrollToTop } from './views/components/AppLayout.jsx'
import { Cadastro } from './views/pages/Cadastro.jsx'
import { Dashboard } from './views/pages/Dashboard.jsx'
import { Feed } from './views/pages/Feed.jsx'
import { Home } from './views/pages/Home.jsx'
import { Login } from './views/pages/Login.jsx'
import { NotFound } from './views/pages/NotFound.jsx'
import { Registrar } from './views/pages/Registrar.jsx'
import { Reviews } from './views/pages/Reviews.jsx'

function RequireAuth() {
  const { isAuthenticated } = useAuthViewModel()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }

  return <AppLayout />
}

function RootRedirect() {
  const { isAuthenticated } = useAuthViewModel()
  return <Navigate to={isAuthenticated ? '/home' : '/login'} replace />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route element={<RequireAuth />}>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/registrar" element={<Registrar />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/feed" element={<Feed />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
