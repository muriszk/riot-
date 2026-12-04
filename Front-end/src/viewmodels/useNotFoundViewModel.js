// VIEWMODEL — NotFound: decide para onde o operador pode retornar.
import { useAuthViewModel } from './AuthViewModel.jsx'

export function useNotFoundViewModel() {
  const { isAuthenticated } = useAuthViewModel()
  return { isAuthenticated }
}
