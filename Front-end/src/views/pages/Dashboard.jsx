import { Link } from 'react-router-dom'
import { useDashboardViewModel } from '../../viewmodels/useDashboardViewModel.js'
import { EmptyState } from '../components/EmptyState.jsx'
import { PageHeader } from '../components/PageHeader.jsx'

function DonutChart({ segments, total, radius }) {
  const circumference = 2 * Math.PI * radius

  return (
    <div className="donut-wrap">
      <div className="donut-figure">
        <svg viewBox="0 0 160 160" className="donut" role="img" aria-label="Distribuição por categoria">
          <circle cx="80" cy="80" r={radius} className="donut-track" />
          {segments.map((segment) =>
            segment.dash > 0 ? (
              <circle
                key={segment.category}
                cx="80"
                cy="80"
                r={radius}
                className="donut-segment"
                stroke={segment.color}
                strokeDasharray={`${segment.dash} ${circumference - segment.dash}`}
                strokeDashoffset={-segment.offset}
              />
            ) : null,
          )}
        </svg>
        <div className="donut-center">
          <strong>{total}</strong>
          <span>OBRAS</span>
        </div>
      </div>
      <ul className="donut-legend">
        {segments.map((segment) => (
          <li key={segment.category}>
            <div className="legend-row">
              <span className="legend-dot" style={{ background: segment.color }} />
              <span className="legend-name">{segment.category.toUpperCase()}</span>
              <strong>{segment.count}</strong>
              <small>{segment.pct}%</small>
            </div>
            <span className="legend-track" aria-hidden="true">
              <span
                style={{
                  width: `${segment.count === 0 ? 0 : Math.max(2, segment.pct)}%`,
                  background: segment.color,
                }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Dashboard() {
  const {
    user,
    stats,
    filter,
    filterOptions,
    setFilter,
    confirmId,
    error,
    kpis,
    categorySegments,
    donutRadius,
    bandRows,
    topCategory,
    topCategoryColor,
    topCategoryPct,
    topBand,
    topBandPct,
    bestReview,
    highScores,
    ownReviews,
    ownTotal,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useDashboardViewModel()

  return (
    <div className="page dashboard-page">
      <PageHeader
        kicker="// SYS.DASHBOARD / TELEMETRIA"
        title="PAINEL DE TELEMETRIA"
        accent="acid"
        meta={`OPERADOR: ${user?.codename ?? '—'}  ▲  ONLINE`}
      />

      <section className="kpi-grid" aria-label="Indicadores do sistema">
        {kpis.map((kpi) => (
          <article
            key={kpi.label}
            className="kpi-card"
            style={{ '--kpi-accent': `var(--${kpi.accent})` }}
          >
            <p>{kpi.label}</p>
            <strong>{kpi.value}</strong>
            <span className="kpi-bar" aria-hidden="true" />
          </article>
        ))}
      </section>

      <section className="charts-grid">
        <article className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h2>DISTRIBUIÇÃO POR CATEGORIA</h2>
              <p className="chart-sub">Volume de obras por tipo de mídia</p>
            </div>
            <span className="mono-note">SCAN / 03 AXIS</span>
          </div>
          <div className="chart-surface">
            <DonutChart
              segments={categorySegments}
              total={stats.total}
              radius={donutRadius}
            />
          </div>
        </article>

        <article className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h2>DISTRIBUIÇÃO POR FAIXA DE NOTAS</h2>
              <p className="chart-sub">Concentração das notas atribuídas</p>
            </div>
            <span className="mono-note">RANGE / 0.0 — 10.0</span>
          </div>
          <div className="chart-surface">
            <div className="score-bars">
              {bandRows.map((band) => (
                <div className="score-band" key={band.label}>
                  <div className="score-band-head">
                    <span>{band.label}</span>
                    <span className="score-band-meta">
                      <strong style={{ color: band.color }}>{band.count}</strong>
                      <small>{band.pct}%</small>
                    </span>
                  </div>
                  <div className="score-band-track">
                    <span
                      style={{
                        width: `${band.count === 0 ? 0 : Math.max(2, band.pct)}%`,
                        background: band.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="chart-scale" aria-hidden="true">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
          <div className="chart-footnote">
            <span>▲ MAIOR CONCENTRAÇÃO: {topBand.label}</span>
            <span>{stats.total} REGISTROS ANALISADOS</span>
          </div>
        </article>
      </section>

      <section className="insight-strip" aria-label="Leitura analítica da telemetria">
        <article className="insight-card">
          <span className="insight-label">CATEGORIA DOMINANTE</span>
          <strong style={{ color: topCategoryColor }}>
            {topCategory[0].toUpperCase()}
          </strong>
          <small>
            {topCategory[1]} obras · {topCategoryPct}% do acervo
          </small>
        </article>
        <article className="insight-card">
          <span className="insight-label">FAIXA PREDOMINANTE</span>
          <strong style={{ color: topBand.color }}>{topBand.label}</strong>
          <small>
            {topBand.count} obras · {topBandPct}% das notas
          </small>
        </article>
        <article className="insight-card">
          <span className="insight-label">MELHOR AVALIADO</span>
          <strong className="insight-title">{bestReview ? bestReview.title : '—'}</strong>
          <small>
            {bestReview
              ? `${bestReview.score.toFixed(1)} / 10 · ${bestReview.category}`
              : 'Sem registros'}
          </small>
        </article>
        <article className="insight-card">
          <span className="insight-label">NOTAS ACIMA DE 9.0</span>
          <strong>
            {String(highScores).padStart(2, '0')}
            <span className="insight-unit">/{String(stats.total).padStart(2, '0')}</span>
          </strong>
          <small>obras em nível de excelência</small>
        </article>
      </section>

      <section className="panel management-panel">
        <div className="panel-head management-head">
          <div>
            <h2>REGISTROS DO OPERADOR</h2>
            <p className="mono-note">
              {ownTotal} REGISTROS PRÓPRIOS // FILTRO: {filter.toUpperCase()}
            </p>
          </div>
          <div className="filter-chips" role="group" aria-label="Filtrar registros">
            {filterOptions.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${filter === item ? 'is-active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
            <Link to="/registrar" className="chip chip-accent">
              + NOVO
            </Link>
          </div>
        </div>

        {error ? (
          <p className="form-error" role="alert">
            <span aria-hidden="true">▲</span> {error}
          </p>
        ) : null}

        {ownReviews.length ? (
          <div className="data-table" role="table" aria-label="Seus registros">
            <div className="data-row data-head" role="row">
              <span role="columnheader">OBRA</span>
              <span role="columnheader">CATEGORIA</span>
              <span role="columnheader">NOTA</span>
              <span role="columnheader">STATUS</span>
              <span role="columnheader">DATA</span>
              <span role="columnheader">AÇÃO</span>
            </div>
            {ownReviews.map((review) => (
              <div className="data-row" role="row" key={review.id}>
                <span className="data-title" role="cell" data-label="Obra">
                  {review.title}
                </span>
                <span className="data-category-cell" role="cell" data-label="Categoria">
                  <span className="data-category" style={{ color: review.accentVar }}>
                    ▲ {review.category.toUpperCase()}
                  </span>
                </span>
                <span className="data-score-cell" role="cell" data-label="Nota">
                  <strong style={{ color: review.accentVar }}>
                    {review.score.toFixed(1)}
                  </strong>
                </span>
                <span className="data-status-cell" role="cell" data-label="Status">
                  <span className={`data-status ${review.statusClass}`}>
                    {review.status}
                  </span>
                </span>
                <span className="data-date" role="cell" data-label="Data">
                  {review.createdAtLabel}
                </span>
                <span className="data-actions" role="cell" data-label="Ação">
                  {confirmId === review.id ? (
                    <>
                      <button
                        type="button"
                        className="link-danger"
                        onClick={() => confirmDelete(review.id)}
                      >
                        CONFIRMAR
                      </button>
                      <button
                        type="button"
                        className="link-muted"
                        onClick={cancelDelete}
                      >
                        CANCELAR
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="link-danger"
                      onClick={() => requestDelete(review.id)}
                    >
                      [ EXCLUIR ]
                    </button>
                  )}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum registro neste filtro"
            accent="magenta"
            action={
              <Link to="/registrar" className="btn btn-solid btn-magenta">
                REGISTRAR OBRA →
              </Link>
            }
          >
            Seu operador ainda não possui registros nesta categoria. Adicione uma avaliação
            para alimentar a telemetria.
          </EmptyState>
        )}

        <div className="management-foot">
          <span className="mono-note">
            A EXCLUSÃO RECALCULA TODOS OS INDICADORES EM TEMPO REAL
          </span>
          <Link to="/feed" className="text-link">
            VER FEED COMPLETO →
          </Link>
        </div>
      </section>
    </div>
  )
}
