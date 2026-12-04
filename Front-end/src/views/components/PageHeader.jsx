export function PageHeader({ kicker, title, accent = 'acid', meta, children }) {
  return (
    <header className="page-head">
      <div className="page-head-copy">
        <p className="eyebrow" style={{ color: `var(--${accent})` }}>
          <span className="eyebrow-mark" aria-hidden="true">
            ▲
          </span>
          {kicker}
        </p>
        <h1 className="page-title">{title}</h1>
      </div>
      <div className="page-head-side">
        {meta ? <p className="page-meta">{meta}</p> : null}
        {children}
      </div>
    </header>
  )
}
