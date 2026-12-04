import { Link } from 'react-router-dom'
import { useReviewsViewModel } from '../../viewmodels/useReviewsViewModel.js'
import { CoverImage } from '../components/CoverImage.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { HexBadge } from '../components/HexBadge.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { ReviewModal } from '../components/ReviewModal.jsx'

export function Reviews() {
  const {
    tabs,
    tab,
    setTab,
    query,
    setQuery,
    sort,
    setSort,
    filtered,
    total,
    activeReview,
    openReview,
    closeReview,
  } = useReviewsViewModel()

  return (
    <div className="page reviews-page">
      <PageHeader
        kicker="// ARCHIVE.REVIEWS / CATÁLOGO"
        title="REVIEWS // ARQUIVO NEGRO"
        accent="crimson"
        meta={`${String(total).padStart(2, '0')} REGISTROS INDEXADOS`}
      />

      <section className="catalog-bar" aria-label="Filtros do catálogo">
        <div className="catalog-tabs" role="tablist" aria-label="Filtrar por categoria">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={`catalog-tab ${tab === item.id ? 'is-active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="catalog-controls">
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="PESQUISAR TÍTULO / TAG / ESTÚDIO"
              aria-label="Pesquisar reviews"
            />
          </label>

          <label className="sort-field">
            <span className="field-label">ORDENAR</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="score">MAIOR NOTA</option>
              <option value="recent">MAIS RECENTES</option>
            </select>
          </label>
        </div>
      </section>

      <div className="catalog-results">
        <span className="mono-note">
          // {filtered.length} RESULTADO(S) — {tab.toUpperCase()}
        </span>
        <span className="mono-note">CLIQUE EM VER REVIEW PARA ABRIR O ARQUIVO</span>
      </div>

      {filtered.length ? (
        <section className="review-grid" aria-label="Catálogo de reviews">
          {filtered.map((review) => (
            <article
              key={review.id}
              className="review-card"
              style={{ '--accent': `var(--${review.accent})` }}
            >
              <button
                type="button"
                className="review-card-cover"
                onClick={() => openReview(review.id)}
                aria-label={`Abrir review de ${review.title}`}
              >
                <CoverImage
                  src={review.cover}
                  alt={`Capa de ${review.title}`}
                  className="review-cover"
                />
                <span className="review-score">{review.score.toFixed(1)}</span>
                <span className="review-category">▲ {review.category.toUpperCase()}</span>
              </button>

              <div className="review-card-body">
                <p className="review-meta">
                  {review.year} · {review.studio} · @{review.userName}
                </p>
                <h2>{review.title}</h2>

                <div className="badge-row">
                  {review.badges.slice(0, 3).map((badge) => (
                    <HexBadge key={badge} accent={review.accent}>
                      {badge}
                    </HexBadge>
                  ))}
                </div>

                <p className="review-excerpt">{review.excerpt}</p>

                <div className="review-card-foot">
                  <span className="mono-note">
                    ▲ {review.upvoteCount} UPVOTES · {review.commentCount} COMENTÁRIOS
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-small"
                    onClick={() => openReview(review.id)}
                  >
                    VER REVIEW →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <EmptyState
          title="Nenhum registro encontrado"
          accent="crimson"
          action={
            <Link to="/registrar" className="btn btn-solid btn-crimson">
              REGISTRAR NOVA OBRA →
            </Link>
          }
        >
          Ajuste os filtros ou pesquise por outro título, tag ou estúdio.
        </EmptyState>
      )}

      <ReviewModal review={activeReview} onClose={closeReview} />
    </div>
  )
}
