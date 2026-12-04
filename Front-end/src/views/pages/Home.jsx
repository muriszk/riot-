import { Link } from 'react-router-dom'
import { useHomeViewModel } from '../../viewmodels/useHomeViewModel.js'
import { CoverImage } from '../components/CoverImage.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { HexBadge } from '../components/HexBadge.jsx'
import { ReviewModal } from '../components/ReviewModal.jsx'

export function Home() {
  const {
    reviews,
    slides,
    latest,
    index,
    slide,
    accent,
    relatedCount,
    titleRating,
    padIndex,
    goToSlide,
    nextSlide,
    pause,
    resume,
    goToReview,
    activeReview,
    openReview,
    closeReview,
    hudDate,
  } = useHomeViewModel()

  if (!slides.length) {
    return (
      <div className="page">
        <EmptyState
          title="Arquivo vazio"
          action={
            <Link to="/registrar" className="btn btn-solid btn-acid">
              REGISTRAR PRIMEIRA OBRA →
            </Link>
          }
        >
          Nenhuma obra foi registrada ainda. Alimente o sistema para iniciar o showcase.
        </EmptyState>
      </div>
    )
  }

  return (
    <div className="home-page">
      <section
        className="hero"
        style={{ '--accent': `var(--${accent})` }}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        aria-roledescription="carrossel"
        aria-label="Destaques do arquivo"
      >
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${slide.cover})` }}
          aria-hidden="true"
        />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content">
          <p className="eyebrow hero-kicker">
            <span aria-hidden="true">▲</span> {padIndex(index + 1)} /{' '}
            {padIndex(slides.length)} — {slide.category.toUpperCase()} // {slide.year}
          </p>

          <h1 className="hero-title">{slide.title}</h1>

          <p className="hero-subtitle">
            {slide.studio} — {slide.year} — {slide.status.toUpperCase()}
          </p>

          <div className="badge-row hero-badges">
            {slide.badges.slice(0, 4).map((badge) => (
              <HexBadge key={badge} accent={accent} filled>
                {badge}
              </HexBadge>
            ))}
          </div>

          <div className="hero-rating">
            <strong>{titleRating.toFixed(1)}</strong>
            <span>
              / 10
              <small>{relatedCount} REGISTRO(S) NA REDE</small>
            </span>
          </div>

          <div className="hero-cta">
            <button
              type="button"
              className="btn btn-outline btn-accent"
              onClick={() => goToReview(slide.id)}
            >
              VER REVIEW →
            </button>
            <Link to="/registrar" className="btn btn-ghost">
              + NOVA AVALIAÇÃO
            </Link>
          </div>
        </div>

        <span className="hero-vertical" aria-hidden="true">
          SYSTEM // ARCHIVE 2077 // SIGNAL STABLE
        </span>

        <div className="hero-pagination" aria-label="Controles do carrossel">
          <span className="pagination-count">
            {padIndex(index + 1)} / {padIndex(slides.length)}
          </span>
          <span className="pagination-line" aria-hidden="true" />
          <div className="pagination-dots">
            {slides.map((item, dotIndex) => (
              <button
                key={item.id}
                type="button"
                className={`pagination-dot ${dotIndex === index ? 'is-active' : ''}`}
                onClick={() => goToSlide(dotIndex)}
                aria-label={`Ver destaque ${dotIndex + 1}: ${item.title}`}
                aria-current={dotIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="pagination-arrow"
            onClick={nextSlide}
            aria-label="Próximo destaque"
          >
            →
          </button>
        </div>

        <div className="hero-side-meta" aria-hidden="true">
          <span>LAT 40.7128</span>
          <span>LON 74.0060</span>
          <span>FREQ 98.4</span>
        </div>
      </section>

      <section className="latest-section">
        <div className="latest-head">
          <div>
            <p className="eyebrow" style={{ color: 'var(--acid)' }}>
              // LIVE FEED / LATEST ENTRIES
            </p>
            <h2>ÚLTIMOS REGISTROS</h2>
          </div>
          <Link to="/registrar" className="btn btn-solid btn-acid">
            + REGISTRAR AVALIAÇÃO
          </Link>
        </div>

        <div className="latest-grid">
          {latest.map((review) => (
            <button
              key={review.id}
              type="button"
              className="latest-card"
              onClick={() => openReview(review)}
              style={{ '--accent': `var(--${review.accent})` }}
            >
              <CoverImage
                src={review.cover}
                alt={`Capa de ${review.title}`}
                className="latest-card-cover"
              />
              <span className="latest-card-category">
                ▲ {review.category.toUpperCase()}
              </span>
              <span className="latest-card-title">{review.title}</span>
              <span className="latest-card-meta">
                <span>@{review.userName}</span>
                <strong>{review.score.toFixed(1)} / 10</strong>
              </span>
            </button>
          ))}
        </div>

        <div className="latest-footer">
          <span className="mono-note">
            // {reviews.length} REGISTROS INDEXADOS — SINCRONIZADO COM O ARQUIVO LOCAL
          </span>
          <Link to="/reviews" className="text-link">
            ABRIR CATÁLOGO COMPLETO →
          </Link>
        </div>
      </section>

      <ReviewModal review={activeReview} onClose={closeReview} />

      <span className="home-side-note" aria-hidden="true">
        {hudDate}
      </span>
    </div>
  )
}
