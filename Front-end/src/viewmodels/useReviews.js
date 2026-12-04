// VIEWMODEL (infra) — vincula a View ao snapshot reativo de reviews do Model.
import { useSyncExternalStore } from 'react'
import { storageService } from '../services/storageService.js'

export function useReviews() {
  return useSyncExternalStore(
    storageService.subscribe,
    storageService.getReviewsSnapshot,
    storageService.getReviewsSnapshot,
  )
}
