// VIEWMODEL — sessão reativa: estado do usuário + comandos de autenticação.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { storageService } from '../services/storageService.js'

const AuthViewModelContext = createContext(null)

export function AuthViewModelProvider({ children }) {
  const [user, setUser] = useState(() => storageService.getSession())

  useEffect(() => {
    const sync = () => {
      const next = storageService.getSession()
      setUser((previous) => {
        if (!next && !previous) return previous
        if (next && previous && next.id === previous.id) return previous
        return next
      })
    }
    sync()
    return storageService.subscribe(sync)
  }, [])

  const login = useCallback((credentials) => {
    const next = storageService.login(credentials)
    setUser(next)
    return next
  }, [])

  const register = useCallback((payload) => {
    const next = storageService.register(payload)
    setUser(next)
    return next
  }, [])

  const logout = useCallback(() => {
    storageService.logout()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user, login, register, logout],
  )

  return (
    <AuthViewModelContext.Provider value={value}>
      {children}
    </AuthViewModelContext.Provider>
  )
}

export function useAuthViewModel() {
  const context = useContext(AuthViewModelContext)
  if (!context) {
    throw new Error('useAuthViewModel deve ser usado dentro de AuthViewModelProvider.')
  }
  return context
}
