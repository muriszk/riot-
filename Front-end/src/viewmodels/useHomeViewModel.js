// VIEWMODEL — Home: carrossel de destaques, últimos registros e modal.
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatHudDate, padIndex } from '../utils/formatters.js'
import { toModalReview } from './mappers.js'
import { useReviews } from './useReviews.js'

export function useHomeViewModel() {
  const reviews = useReviews()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activeReview, setActiveReview] = useState(null)

  const slides = useMemo(() => {
    const featured = reviews.filter((review) => review.featured)
    const pool = featured.length >= 5 ? featured : reviews
    return [...pool].sort((a, b) => b.score - a.score).slice(0, 5)
  }, [reviews])

  const latest = useMemo(
    () =>
      [...reviews]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4),
    [reviews],
  )

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduceMotion || slides.length <= 1) return undefined
    const interval = window.setInterval(() => {
      setIndex((value) => (value + 1) % slides.length)
    }, 7000)
    return () => window.clearInterval(interval)
  }, [paused, slides.length])

  useEffect(() => {
    if (index > slides.length - 1) setIndex(0)
  }, [index, slides.length])

  const slide = slides[index] ?? slides[0] ?? null
  const accent = slide?.accent ?? 'acid'

  const related = slide
    ? reviews.filter(
        (review) => review.title.toLowerCase() === slide.title.toLowerCase(),
      )
    : []

  const relatedCount = related.length || 1
  const titleRating = related.length
    ? related.reduce((sum, review) => sum + review.score, 0) / related.length
    : slide?.score ?? 0

  const goToSlide = (nextIndex) => setIndex(nextIndex)
  const nextSlide = () => setIndex((value) => (value + 1) % slides.length)
  const pause = () => setPaused(true)
  const resume = () => setPaused(false)
  const goToReview = (reviewId) => navigate(`/reviews?open=${reviewId}`)
  const openReview = (review) => setActiveReview(toModalReview(review))
  const closeReview = () => setActiveReview(null)

  return {
    reviews,
    slides,
    latest,
    index,
    slide,
    accent,
    relatedCount,
    titleRating,
    paused,
    padIndex,
    goToSlide,
    nextSlide,
    pause,
    resume,
    goToReview,
    activeReview,
    openReview,
    closeReview,
    hudDate: formatHudDate(new Date().toISOString()),
  }
}
