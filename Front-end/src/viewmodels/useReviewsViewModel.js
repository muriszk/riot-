// VIEWMODEL — Reviews: abas, busca, ordenação e modal via query string.
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATALOG_TABS } from '../models/domain.js'
import { excerpt } from '../utils/formatters.js'
import { toModalReview } from './mappers.js'
import { useReviews } from './useReviews.js'

export function useReviewsViewModel() {
  const reviews = useReviews()
  const [searchParams, setSearchParams] = useSearchParams()
  const [tab, setTab] = useState('todos')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('score')

  const openId = searchParams.get('open')
  const activeReview = toModalReview(
    reviews.find((review) => review.id === openId) ?? null,
  )

  const filtered = useMemo(() => {
    const activeTab = CATALOG_TABS.find((item) => item.id === tab)
    const normalized = query.trim().toLowerCase()

    return reviews
      .filter((review) => !activeTab?.category || review.category === activeTab.category)
      .filter((review) => {
        if (!normalized) return true
        const haystack = [
          review.title,
          review.studio,
          review.category,
          ...review.badges,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(normalized)
      })
      .sort((a, b) =>
        sort === 'score'
          ? b.score - a.score
          : new Date(b.createdAt) - new Date(a.createdAt),
      )
      .map((review) => ({
        ...review,
        excerpt: excerpt(review.review),
        upvoteCount: review.upvotes.length,
        commentCount: review.comments.length,
      }))
  }, [reviews, tab, query, sort])

  const openReview = (id) => setSearchParams({ open: id }, { replace: true })
  const closeReview = () => setSearchParams({}, { replace: true })

  return {
    reviews,
    tabs: CATALOG_TABS,
    tab,
    setTab,
    query,
    setQuery,
    sort,
    setSort,
    filtered,
    total: reviews.length,
    activeReview,
    openReview,
    closeReview,
  }
}
