// VIEWMODEL — Layout autenticado: navegação, menu mobile e logout.
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthViewModel } from './AuthViewModel.jsx'

export const NAV_ITEMS = [
  { to: '/home', label: 'HOME', index: '01' },
  { to: '/dashboard', label: 'DASHBOARD', index: '02' },
  { to: '/registrar', label: 'REGISTRAR', index: '03' },
  { to: '/reviews', label: 'REVIEWS', index: '04' },
  { to: '/feed', label: 'FEED', index: '05' },
]

export function useAppLayoutViewModel() {
  const { user, logout } = useAuthViewModel()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const toggleMenu = () => setOpen((value) => !value)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return { user, open, navItems: NAV_ITEMS, toggleMenu, handleLogout }
}
