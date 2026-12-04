// MODEL — entidade Review e cálculos de domínio.
import { ACCENTS, CATEGORY_ACCENT, CATEGORIES, STATUSES } from './domain.js'
import { makeId } from '../utils/id.js'

export const normalizeReview = (review) => ({
  id: review.id ?? makeId('rev'),
  title: String(review.title ?? 'Sem título').trim(),
  category: CATEGORIES.includes(review.category) ? review.category : 'Anime',
  year: Number(review.year) || new Date().getFullYear(),
  studio: String(review.studio ?? 'Desconhecido').trim(),
  score: Math.min(10, Math.max(0, Number(review.score) || 0)),
  status: STATUSES.includes(review.status) ? review.status : 'Concluído',
  badges: Array.isArray(review.badges) ? review.badges.slice(0, 6) : [],
  cover: String(review.cover ?? '').trim(),
  accent: ACCENTS[review.accent] ? review.accent : 'acid',
  featured: Boolean(review.featured),
  userId: review.userId ?? 'anonymous',
  userName: review.userName ?? 'anon',
  createdAt: review.createdAt ?? new Date().toISOString(),
  upvotes: Array.isArray(review.upvotes) ? review.upvotes : [],
  comments: Array.isArray(review.comments)
    ? review.comments.map((comment) => ({
        id: comment.id ?? makeId('comment'),
        userId: comment.userId ?? 'anonymous',
        userName: comment.userName ?? 'anon',
        text: String(comment.text ?? '').slice(0, 1200),
        createdAt: comment.createdAt ?? new Date().toISOString(),
      }))
    : [],
  review: String(review.review ?? ''),
})

export const resolveAccent = (category) => CATEGORY_ACCENT[category] ?? 'acid'

export const calculateStats = (reviews) => {
  const total = reviews.length
  const average = total
    ? reviews.reduce((sum, review) => sum + review.score, 0) / total
    : 0
  const byCategory = {
    Anime: reviews.filter((review) => review.category === 'Anime').length,
    Filme: reviews.filter((review) => review.category === 'Filme').length,
    Jogo: reviews.filter((review) => review.category === 'Jogo').length,
  }
  const bands = [
    { label: '9.0 — 10.0', min: 9, max: 10, color: ACCENTS.acid },
    { label: '8.0 — 8.9', min: 8, max: 8.99, color: ACCENTS.amber },
    { label: '7.0 — 7.9', min: 7, max: 7.99, color: ACCENTS.crimson },
    { label: '0.0 — 6.9', min: 0, max: 6.99, color: ACCENTS.magenta },
  ].map((band) => ({
    ...band,
    count: reviews.filter(
      (review) => review.score >= band.min && review.score <= band.max,
    ).length,
  }))
  return { total, average, byCategory, bands }
}
