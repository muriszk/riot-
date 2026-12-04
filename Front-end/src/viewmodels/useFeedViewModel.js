// VIEWMODEL — Feed: timeline, upvotes, comentários e status da rede.
import { useMemo, useState } from 'react'
import { FEED_CATEGORY_BARS } from '../models/domain.js'
import { storageService } from '../services/storageService.js'
import { formatHudDate, splitParagraphs } from '../utils/formatters.js'
import { useAuthViewModel } from './AuthViewModel.jsx'
import { useReviews } from './useReviews.js'

const CATEGORY_KEY = { ANIME: 'Anime', FILME: 'Filme', JOGO: 'Jogo' }

export function useFeedViewModel() {
  const reviews = useReviews()
  const { user } = useAuthViewModel()
  const [drafts, setDrafts] = useState({})
  const [errors, setErrors] = useState({})

  const sorted = useMemo(
    () =>
      [...reviews].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      ),
    [reviews],
  )

  const totals = useMemo(
    () => ({
      upvotes: reviews.reduce((sum, review) => sum + review.upvotes.length, 0),
      comments: reviews.reduce((sum, review) => sum + review.comments.length, 0),
      Anime: reviews.filter((review) => review.category === 'Anime').length,
      Filme: reviews.filter((review) => review.category === 'Filme').length,
      Jogo: reviews.filter((review) => review.category === 'Jogo').length,
    }),
    [reviews],
  )

  const feedItems = useMemo(
    () =>
      sorted.map((review, index) => {
        const accent = review.accent ?? 'acid'
        const hasVoted = Boolean(user && review.upvotes.includes(user.id))
        return {
          ...review,
          accent,
          hasVoted,
          paragraphs: splitParagraphs(review.review),
          draft: drafts[review.id] ?? '',
          error: errors[review.id] ?? '',
          createdAtLabel: formatHudDate(review.createdAt),
          transmissionIndex: sorted.length - index,
          upvoteCount: review.upvotes.length,
          commentCount: review.comments.length,
          comments: review.comments.map((comment) => ({
            ...comment,
            createdAtLabel: formatHudDate(comment.createdAt),
          })),
        }
      }),
    [sorted, user, drafts, errors],
  )

  const categoryBars = FEED_CATEGORY_BARS.map(({ label, accent }) => {
    const count = totals[CATEGORY_KEY[label]] ?? 0
    return {
      label,
      accent,
      count,
      pct: reviews.length ? (count / reviews.length) * 100 : 0,
    }
  })

  const handleUpvote = (reviewId) => {
    try {
      storageService.toggleUpvote(reviewId, user?.id)
      setErrors((previous) => ({ ...previous, [reviewId]: '' }))
    } catch (err) {
      setErrors((previous) => ({ ...previous, [reviewId]: err.message }))
    }
  }

  const updateDraft = (reviewId, value) => {
    setDrafts((previous) => ({ ...previous, [reviewId]: value }))
  }

  const handleComment = (event, reviewId) => {
    event.preventDefault()
    const text = drafts[reviewId] ?? ''
    try {
      storageService.addComment(reviewId, user, text)
      setDrafts((previous) => ({ ...previous, [reviewId]: '' }))
      setErrors((previous) => ({ ...previous, [reviewId]: '' }))
    } catch (err) {
      setErrors((previous) => ({ ...previous, [reviewId]: err.message }))
    }
  }

  return {
    user,
    reviews,
    feedItems,
    totals,
    categoryBars,
    handleUpvote,
    updateDraft,
    handleComment,
    hudDate: formatHudDate(new Date().toISOString()),
  }
}
