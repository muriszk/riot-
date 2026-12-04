// VIEWMODEL — Login: formulário e comando de autenticação.
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthViewModel } from './AuthViewModel.jsx'

export function useLoginViewModel() {
  const { user, isAuthenticated, login } = useAuthViewModel()
  const navigate = useNavigate()
  const location = useLocation()
  const [identity, setIdentity] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state?.from || '/home'

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      login({ identity, password })
      navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const togglePassword = () => setShowPassword((value) => !value)

  return {
    user,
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
  }
}
