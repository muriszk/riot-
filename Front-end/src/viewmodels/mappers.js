// VIEWMODEL helpers — transformam entidades do Model em dados prontos para a View.
import { formatHudDate, splitParagraphs } from '../utils/formatters.js'

export const toModalReview = (review) => {
  if (!review) return null
  return {
    ...review,
    createdAtLabel: formatHudDate(review.createdAt),
    paragraphs: splitParagraphs(review.review),
  }
}
