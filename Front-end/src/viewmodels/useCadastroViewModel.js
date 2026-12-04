// VIEWMODEL — Cadastro: formulário, confirmação de senha e criação de identidade.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthViewModel } from './AuthViewModel.jsx'

const createInitialForm = () => ({
  codename: '',
  email: '',
  password: '',
  confirm: '',
})

export function useCadastroViewModel() {
  const { user, isAuthenticated, register } = useAuthViewModel()
  const navigate = useNavigate()
  const [form, setForm] = useState(createInitialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (form.password !== form.confirm) {
      setError('As senhas não coincidem. Verifique a confirmação.')
      return
    }

    setSubmitting(true)
    try {
      register({
        codename: form.codename,
        email: form.email,
        password: form.password,
      })
      navigate('/home', { replace: true })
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
    form,
    showPassword,
    togglePassword,
    error,
    submitting,
    update,
    handleSubmit,
  }
}
