import { useRegistrarViewModel } from '../../viewmodels/useRegistrarViewModel.js'
import { CoverImage } from '../components/CoverImage.jsx'
import { HexBadge } from '../components/HexBadge.jsx'
import { PageHeader } from '../components/PageHeader.jsx'

export function Registrar() {
  const {
    user,
    form,
    error,
    submitting,
    accent,
    previewBadges,
    scorePercent,
    validationHints,
    options,
    maxYear,
    hudDate,
    update,
    toggleBadge,
    handleSubmit,
    resetForm,
  } = useRegistrarViewModel()

  return (
    <div className="page register-page" style={{ '--accent': `var(--${accent})` }}>
      <PageHeader
        kicker="// SYS.INPUT / NOVO REGISTRO"
        title="REGISTRAR AVALIAÇÃO"
        accent={accent}
        meta="▲ FORMULÁRIO ATIVO / SINCRONIZAÇÃO LOCAL"
      >
        <span className="head-badge">
          OPERADOR @{user?.codename ?? '—'}
        </span>
      </PageHeader>

      <form className="register-grid" onSubmit={handleSubmit} noValidate>
        <div className="register-form">
          <div className="form-section">
            <div className="form-section-head">
              <span className="section-index">01</span>
              <h2>IDENTIFICAÇÃO DA OBRA</h2>
            </div>

            <label className="field">
              <span className="field-label">TÍTULO DA OBRA *</span>
              <input
                type="text"
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
                placeholder="ex: Cyberpunk: Edgerunners"
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span className="field-label">ANO DE LANÇAMENTO *</span>
                <input
                  type="number"
                  value={form.year}
                  onChange={(event) => update('year', event.target.value)}
                  min="1900"
                  max={maxYear}
                  required
                />
              </label>

              <label className="field">
                <span className="field-label">ESTÚDIO / DESENVOLVEDORA *</span>
                <input
                  type="text"
                  value={form.studio}
                  onChange={(event) => update('studio', event.target.value)}
                  placeholder="ex: Studio Trigger"
                  required
                />
              </label>
            </div>

            <div className="field">
              <span className="field-label">CATEGORIA *</span>
              <div className="category-options" role="group" aria-label="Categoria da obra">
                {options.categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`category-option ${
                      form.category === category ? 'is-active' : ''
                    }`}
                    onClick={() => update('category', category)}
                  >
                    <span className="category-glyph" aria-hidden="true">
                      {category === 'Anime' ? '雨' : category === 'Filme' ? '眼' : '◆'}
                    </span>
                    {category === 'Jogo' ? 'JOGO CYBERPUNK' : category.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-head">
              <span className="section-index">02</span>
              <h2>TELEMETRIA E CLASSIFICAÇÃO</h2>
            </div>

            <div className="field">
              <div className="range-head">
                <span className="field-label">NOTA // 0.0 — 10.0 *</span>
                <strong style={{ color: `var(--${accent})` }}>
                  {Number(form.score).toFixed(1)}
                </strong>
              </div>
              <input
                className="neon-range"
                type="range"
                min="0"
                max="10"
                step="0.1"
                value={form.score}
                onChange={(event) => update('score', Number(event.target.value))}
                style={{ '--range-pct': `${scorePercent}%` }}
                aria-label="Nota de 0 a 10"
              />
              <div className="range-scale" aria-hidden="true">
                <span>0.0</span>
                <span>2.5</span>
                <span>5.0</span>
                <span>7.5</span>
                <span>10.0</span>
              </div>
            </div>

            <label className="field">
              <span className="field-label">STATUS *</span>
              <select
                value={form.status}
                onChange={(event) => update('status', event.target.value)}
              >
                {options.statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <div className="field">
              <span className="field-label">BADGES HEXAGONAIS</span>
              <div className="badge-picker" role="group" aria-label="Badges da obra">
                {options.badges.map((badge) => {
                  const active = form.badges.includes(badge)
                  return (
                    <button
                      key={badge}
                      type="button"
                      className={`badge-pick ${active ? 'is-active' : ''}`}
                      onClick={() => toggleBadge(badge)}
                      aria-pressed={active}
                      style={{ '--badge-color': `var(--${accent})` }}
                    >
                      <span className="hex-mark" aria-hidden="true" />
                      {badge}
                    </button>
                  )
                })}
              </div>
              <p className="field-hint">Selecione ao menos um badge para indexar a obra.</p>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-head">
              <span className="section-index">03</span>
              <h2>ARTE E REVIEW</h2>
            </div>

            <label className="field">
              <span className="field-label">URL DA CAPA</span>
              <input
                type="url"
                value={form.cover}
                onChange={(event) => update('cover', event.target.value)}
                placeholder="https://..."
              />
            </label>

            <div className="cover-presets" role="group" aria-label="Artes pré-definidas">
              {options.coverPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`cover-preset ${
                    form.cover === preset.url ? 'is-active' : ''
                  }`}
                  onClick={() => update('cover', preset.url)}
                  title={preset.label}
                >
                  <img src={preset.url} alt="" loading="lazy" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>

            <label className="field">
              <span className="field-label">REVIEW COMPLETA *</span>
              <textarea
                value={form.review}
                onChange={(event) => update('review', event.target.value)}
                placeholder="Escreva sua análise técnica, impressões e veredito..."
                rows={6}
                required
              />
              <span className="field-hint">
                {form.review.trim().length} caracteres // use parágrafos para separar ideias.
              </span>
            </label>
          </div>

          {error ? (
            <p className="form-error" role="alert">
              <span aria-hidden="true">▲</span> {error}
            </p>
          ) : null}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-solid"
              style={{ background: `var(--${accent})`, color: 'var(--bg)' }}
              disabled={submitting}
            >
              {submitting ? 'TRANSMITINDO...' : 'TRANSMITIR REGISTRO →'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              LIMPAR TERMINAL
            </button>
            <span className="form-checklist">
              {validationHints.map((hint) => (
                <span key={hint.label} className={hint.ok ? 'is-ok' : ''}>
                  {hint.ok ? '■' : '□'} {hint.label}
                </span>
              ))}
            </span>
          </div>
        </div>

        <aside className="register-preview">
          <div className="preview-label">
            <span>PREVIEW / LIVE</span>
            <span className="preview-pulse" aria-hidden="true" />
          </div>

          <div className="preview-card">
            <CoverImage
              src={form.cover}
              alt={`Pré-visualização da capa de ${form.title || 'nova obra'}`}
              className="preview-cover"
              loading="eager"
            />
            <div className="preview-card-body">
              <p className="preview-kicker" style={{ color: `var(--${accent})` }}>
                ▲ {form.category.toUpperCase()} // {form.year || '----'}
              </p>
              <h2>{form.title.trim() || 'TÍTULO DA OBRA'}</h2>
              <p className="preview-studio">
                {form.studio.trim() || 'ESTÚDIO / DESENVOLVEDORA'}
              </p>
              <div className="badge-row">
                {previewBadges.map((badge) => (
                  <HexBadge key={badge} accent={accent}>
                    {badge}
                  </HexBadge>
                ))}
              </div>
              <div className="preview-score-row">
                <strong style={{ color: `var(--${accent})` }}>
                  {Number(form.score).toFixed(1)}
                </strong>
                <span>
                  / 10
                  <small>{form.status.toUpperCase()}</small>
                </span>
              </div>
            </div>
          </div>

          <div className="preview-meta">
            <span>
              <small>OPERADOR</small>@{user?.codename ?? '—'}
            </span>
            <span>
              <small>TIMESTAMP</small>
              {hudDate}
            </span>
            <span>
              <small>SINCRONIZAÇÃO</small>DASHBOARD / REVIEWS / FEED
            </span>
          </div>

          <div className="preview-note">
            <span aria-hidden="true">▲</span>
            <p>
              Os dados são persistidos no localStorage e propagados imediatamente para todas
              as telas do sistema.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
