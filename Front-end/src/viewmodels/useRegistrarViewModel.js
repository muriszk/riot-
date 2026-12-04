// VIEWMODEL — Registrar: estado do formulário, validação e envio ao Model.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BADGES,
  CATEGORIES,
  COVER_PRESETS,
  STATUSES,
} from '../models/domain.js'
import { resolveAccent } from '../models/reviewModel.js'
import { storageService } from '../services/storageService.js'
import { formatHudDate } from '../utils/formatters.js'
import { useAuthViewModel } from './AuthViewModel.jsx'

const createInitialForm = () => ({
  title: '',
  category: 'Anime',
  year: String(new Date().getFullYear()),
  studio: '',
  score: 8.5,
  status: 'Concluído',
  badges: ['Netrunner', 'Distopia'],
  cover: COVER_PRESETS[0].url,
  review: '',
})

export function useRegistrarViewModel() {
  const { user } = useAuthViewModel()
  const navigate = useNavigate()
  const [form, setForm] = useState(createInitialForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const accent = resolveAccent(form.category)
  const previewBadges = form.badges.length ? form.badges : ['Netrunner']
  const scorePercent = Math.min(100, Math.max(0, (Number(form.score) / 10) * 100))

  const validationHints = useMemo(
    () => [
      { label: 'TÍTULO', ok: form.title.trim().length > 0 },
      { label: 'ESTÚDIO', ok: form.studio.trim().length > 0 },
      { label: 'REVIEW', ok: form.review.trim().length > 0 },
    ],
    [form.title, form.studio, form.review],
  )

  const update = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    setError('')
  }

  const toggleBadge = (badge) => {
    setForm((previous) => ({
      ...previous,
      badges: previous.badges.includes(badge)
        ? previous.badges.filter((item) => item !== badge)
        : [...previous.badges, badge],
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const created = storageService.addReview(
        {
          ...form,
          year: Number(form.year),
          score: Number(form.score),
          accent,
        },
        user,
      )
      navigate(`/reviews?open=${created.id}`)
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setForm(createInitialForm())
    setError('')
  }

  return {
    user,
    form,
    error,
    submitting,
    accent,
    previewBadges,
    scorePercent,
    validationHints,
    options: {
      categories: CATEGORIES,
      statuses: STATUSES,
      badges: BADGES,
      coverPresets: COVER_PRESETS,
    },
    maxYear: new Date().getFullYear() + 5,
    hudDate: formatHudDate(new Date().toISOString()),
    update,
    toggleBadge,
    handleSubmit,
    resetForm,
  }
}
