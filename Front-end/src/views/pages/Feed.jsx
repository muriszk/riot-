import { Link } from 'react-router-dom'
import { useFeedViewModel } from '../../viewmodels/useFeedViewModel.js'
import { CoverImage } from '../components/CoverImage.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { HexBadge } from '../components/HexBadge.jsx'
import { PageHeader } from '../components/PageHeader.jsx'

export function Feed() {
  const {
    user,
    reviews,
    feedItems,
    totals,
    categoryBars,
    handleUpvote,
    updateDraft,
    handleComment,
    hudDate,
  } = useFeedViewModel()

  return (
    <div className="page feed-page">
      <PageHeader
        kicker="// NETWORK.LOG / TRANSMISSÕES"
        title="FEED DE AVALIAÇÕES"
        accent="amber"
        meta={`● LIVE / ${String(reviews.length).padStart(2, '0')} TRANSMISSÕES`}
      />

      <div className="feed-layout">
        <section className="feed-timeline" aria-label="Timeline de avaliações">
          {feedItems.length ? (
            feedItems.map((review, index) => (
              <article
                key={review.id}
                className="feed-item"
                style={{ '--accent': `var(--${review.accent})` }}
              >
                <div className="feed-rail" aria-hidden="true">
                  <span className="feed-node" />
                  {index < feedItems.length - 1 ? <span className="feed-line" /> : null}
                </div>

                <div className="feed-card">
                  <header className="feed-head">
                    <div className="feed-identity">
                      <span className="feed-avatar" aria-hidden="true">
                        {review.userName.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <strong>@{review.userName}</strong>
                        <span className="mono-note">
                          TRANSMISSÃO #{String(review.transmissionIndex).padStart(3, '0')}
                        </span>
                      </div>
                    </div>
                    <div className="feed-time">
                      <span>{review.createdAtLabel}</span>
                      <span className="feed-live">● LOGGED</span>
                    </div>
                  </header>

                  <div className="feed-body">
                    <Link
                      to={`/reviews?open=${review.id}`}
                      className="feed-thumb-link"
                      aria-label={`Abrir review de ${review.title}`}
                    >
                      <CoverImage
                        src={review.cover}
                        alt={`Capa de ${review.title}`}
                        className="feed-thumb"
                      />
                    </Link>

                    <div className="feed-copy">
                      <div className="feed-labels">
                        <span className="feed-category">
                          ▲ {review.category.toUpperCase()}
                        </span>
                        <h2>{review.title}</h2>
                        <strong className="feed-score">
                          {review.score.toFixed(1)} <small>/ 10</small>
                        </strong>
                      </div>

                      <p className="feed-submeta">
                        {review.year} · {review.studio} · {review.status}
                      </p>

                      <div className="badge-row">
                        {review.badges.map((badge) => (
                          <HexBadge key={badge} accent={review.accent}>
                            {badge}
                          </HexBadge>
                        ))}
                      </div>

                      <div className="feed-review-copy">
                        {review.paragraphs.map((paragraph, paragraphIndex) => (
                          <p key={`${review.id}-p-${paragraphIndex}`}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <footer className="feed-foot">
                    <div className="feed-actions">
                      <button
                        type="button"
                        className={`upvote-btn ${review.hasVoted ? 'is-active' : ''}`}
                        onClick={() => handleUpvote(review.id)}
                        aria-pressed={review.hasVoted}
                      >
                        ▲ UPVOTE <span>{review.upvoteCount}</span>
                      </button>
                      <span className="feed-action-note">
                        ⌕ COMENTÁRIOS <span>{review.commentCount}</span>
                      </span>
                      <Link to={`/reviews?open=${review.id}`} className="feed-action-link">
                        ABRIR ARQUIVO →
                      </Link>
                    </div>

                    <div className="comments-block">
                      {review.comments.length ? (
                        <ul className="comment-list">
                          {review.comments.map((comment) => (
                            <li key={comment.id}>
                              <span className="comment-avatar" aria-hidden="true">
                                {comment.userName.slice(0, 1).toUpperCase()}
                              </span>
                              <div>
                                <p className="comment-meta">
                                  @{comment.userName} · {comment.createdAtLabel}
                                </p>
                                <p className="comment-text">{comment.text}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="comment-empty">// NENHUM COMENTÁRIO NESTE LOG</p>
                      )}

                      <form
                        className="comment-form"
                        onSubmit={(event) => handleComment(event, review.id)}
                      >
                        <label className="comment-input-wrap">
                          <span className="sr-only">
                            Adicionar comentário à review de {review.title}
                          </span>
                          <input
                            type="text"
                            value={review.draft}
                            onChange={(event) =>
                              updateDraft(review.id, event.target.value)
                            }
                            placeholder={`COMENTAR COMO @${
                              user?.codename ?? 'ANON'
                            }...`}
                            maxLength={1200}
                          />
                        </label>
                        <button type="submit" className="btn btn-outline btn-small">
                          ENVIAR →
                        </button>
                      </form>

                      {review.error ? (
                        <p className="form-error comment-error" role="alert">
                          <span aria-hidden="true">▲</span> {review.error}
                        </p>
                      ) : null}
                    </div>
                  </footer>
                </div>
              </article>
            ))
          ) : (
            <EmptyState
              title="Nenhuma transmissão na rede"
              accent="amber"
              action={
                <Link to="/registrar" className="btn btn-solid btn-amber">
                  INICIAR TRANSMISSÃO →
                </Link>
              }
            >
              O feed está vazio. Registre uma avaliação para publicar o primeiro log.
            </EmptyState>
          )}
        </section>

        <aside className="feed-sidebar" aria-label="Status da rede">
          <div className="panel network-panel">
            <div className="panel-head">
              <h2>NETWORK STATUS</h2>
              <span className="network-live" aria-hidden="true">
                ●
              </span>
            </div>
            <div className="network-stats">
              <div>
                <span>LOGS</span>
                <strong>{String(reviews.length).padStart(2, '0')}</strong>
              </div>
              <div>
                <span>UPVOTES</span>
                <strong>{String(totals.upvotes).padStart(2, '0')}</strong>
              </div>
              <div>
                <span>COMENTÁRIOS</span>
                <strong>{String(totals.comments).padStart(2, '0')}</strong>
              </div>
            </div>
            <div className="network-bars">
              {categoryBars.map((bar) => (
                <div key={bar.label} className="network-bar-row">
                  <span>{bar.label}</span>
                  <span className="network-bar-track">
                    <span
                      style={{
                        width: `${bar.pct}%`,
                        background: `var(--${bar.accent})`,
                      }}
                    />
                  </span>
                  <strong>{String(bar.count).padStart(2, '0')}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="panel sidebar-cta">
            <p className="eyebrow" style={{ color: 'var(--acid)' }}>
              // TRANSMITIR
            </p>
            <h3>TEM UMA OBRA NA MENTE?</h3>
            <p>
              Registre a avaliação e publique instantaneamente no feed, no catálogo e na
              dashboard.
            </p>
            <Link to="/registrar" className="btn btn-solid btn-acid">
              + NOVA AVALIAÇÃO
            </Link>
          </div>

          <p className="mono-note feed-side-note">
            SESSION: @{user?.codename} // SYNC LOCAL ACTIVE
            <br />
            {hudDate}
          </p>
        </aside>
      </div>
    </div>
  )
}
