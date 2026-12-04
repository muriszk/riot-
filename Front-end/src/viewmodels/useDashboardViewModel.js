// VIEWMODEL — Dashboard: KPIs, dados dos gráficos, insights e tabela do operador.
import { useMemo, useState } from 'react'
import {
  CATEGORY_COLORS,
  FILTERS,
  STATUS_CLASS,
} from '../models/domain.js'
import { calculateStats } from '../models/reviewModel.js'
import { storageService } from '../services/storageService.js'
import { formatHudDate } from '../utils/formatters.js'
import { useAuthViewModel } from './AuthViewModel.jsx'
import { useReviews } from './useReviews.js'

const DONUT_RADIUS = 52

export function useDashboardViewModel() {
  const reviews = useReviews()
  const { user } = useAuthViewModel()
  const [filter, setFilter] = useState('Todos')
  const [confirmId, setConfirmId] = useState(null)
  const [error, setError] = useState('')

  const stats = useMemo(() => calculateStats(reviews), [reviews])

  const categoryEntries = Object.entries(stats.byCategory)
  const topCategory = categoryEntries.reduce(
    (best, entry) => (entry[1] > best[1] ? entry : best),
    categoryEntries[0],
  )
  const topCategoryPct = stats.total
    ? Math.round((topCategory[1] / stats.total) * 100)
    : 0
  const topBand = stats.bands.reduce(
    (best, band) => (band.count > best.count ? band : best),
    stats.bands[0],
  )
  const topBandPct = stats.total
    ? Math.round((topBand.count / stats.total) * 100)
    : 0
  const bestReview = reviews.reduce(
    (best, review) => (!best || review.score > best.score ? review : best),
    null,
  )
  const highScores = reviews.filter((review) => review.score >= 9).length

  const circumference = 2 * Math.PI * DONUT_RADIUS
  let accumulated = 0
  const categorySegments = categoryEntries.map(([category, count]) => {
    const share = stats.total ? count / stats.total : 0
    const dash = share * circumference
    const segment = {
      category,
      count,
      share,
      pct: Math.round(share * 100),
      dash,
      offset: accumulated,
      color: CATEGORY_COLORS[category],
    }
    accumulated += dash
    return segment
  })

  const bandRows = stats.bands.map((band) => ({
    ...band,
    pct: stats.total ? Math.round((band.count / stats.total) * 100) : 0,
  }))

  const kpis = [
    {
      label: 'TOTAL DE OBRAS AVALIADAS',
      value: String(stats.total).padStart(2, '0'),
      accent: 'acid',
    },
    { label: 'MÉDIA GERAL DAS NOTAS', value: stats.average.toFixed(1), accent: 'amber' },
    {
      label: 'TOTAL DE ANIMES',
      value: String(stats.byCategory.Anime).padStart(2, '0'),
      accent: 'crimson',
    },
    {
      label: 'TOTAL DE FILMES',
      value: String(stats.byCategory.Filme).padStart(2, '0'),
      accent: 'magenta',
    },
    {
      label: 'JOGOS CYBERPUNK',
      value: String(stats.byCategory.Jogo).padStart(2, '0'),
      accent: 'acid',
    },
  ]

  const ownTotal = reviews.filter((review) => review.userId === user?.id).length

  const ownReviews = useMemo(
    () =>
      reviews
        .filter((review) => review.userId === user?.id)
        .filter((review) => filter === 'Todos' || review.category === filter)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((review) => ({
          ...review,
          accentVar: `var(--${review.accent})`,
          statusClass: STATUS_CLASS[review.status] ?? '',
          createdAtLabel: formatHudDate(review.createdAt),
        })),
    [reviews, user?.id, filter],
  )

  const requestDelete = (reviewId) => {
    setError('')
    setConfirmId(reviewId)
  }
  const cancelDelete = () => setConfirmId(null)
  const confirmDelete = (reviewId) => {
    setError('')
    try {
      storageService.deleteReview(reviewId, user)
      setConfirmId(null)
    } catch (err) {
      setError(err.message)
    }
  }

  return {
    user,
    stats,
    filter,
    filterOptions: FILTERS,
    setFilter,
    confirmId,
    error,
    kpis,
    categorySegments,
    donutRadius: DONUT_RADIUS,
    bandRows,
    topCategory,
    topCategoryColor: CATEGORY_COLORS[topCategory[0]],
    topCategoryPct,
    topBand,
    topBandPct,
    bestReview,
    highScores,
    ownReviews,
    ownTotal,
    requestDelete,
    cancelDelete,
    confirmDelete,
  }
}
