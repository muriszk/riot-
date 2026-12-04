import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { formatHudDate, splitParagraphs } from '../../utils/formatters.js'
import { CoverImage } from './CoverImage.jsx'
import { HexBadge } from './HexBadge.jsx'

export function ReviewModal({ review, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!review) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [review, onClose])

  if (!review) return null

  const accent = review.accent ?? 'acid'
  const paragraphs = review.paragraphs ?? splitParagraphs(review.review)
  const createdAtLabel = review.createdAtLabel ?? formatHudDate(review.createdAt)

  return createPortal(
    <div
      className="modal-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <article
        className="review-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        style={{ '--accent': `var(--${accent})` }}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          ref={closeRef}
          aria-label="Fechar review"
        >
          [ FECHAR × ]
        </button>
        <div className="modal-cover">
          <CoverImage src={review.cover} alt={`Capa de ${review.title}`} loading="eager" />
          <div className="modal-cover-top">
            <span className="hud-tag">▲ {review.category.toUpperCase()}</span>
            <span className="hud-tag">{review.year}</span>
          </div>
          <div className="modal-score">
            <strong>{review.score.toFixed(1)}</strong>
            <span>/ 10</span>
          </div>
        </div>

        <div className="modal-body">
          <p className="eyebrow">
            REVIEW COMPLETA // @{review.userName} // {createdAtLabel}
          </p>
          <h2 id="review-modal-title">{review.title}</h2>
          <p className="modal-subline">
            {review.studio} · {review.status} · {review.upvotes.length} upvotes ·{' '}
            {review.comments.length} comentários
          </p>
          <div className="badge-row">
            {review.badges.map((badge) => (
              <HexBadge key={badge} accent={accent}>
                {badge}
              </HexBadge>
            ))}
          </div>
          <div className="modal-review-copy">
            {paragraphs.map((paragraph, index) => (
              <p key={`${review.id}-paragraph-${index}`}>{paragraph}</p>
            ))}
          </div>
          <div className="modal-footer">
            <span className="mono-note">// FIM DO ARQUIVO</span>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              VOLTAR AO CATÁLOGO
            </button>
          </div>
        </div>
      </article>
    </div>,
    document.body,
  )
}
