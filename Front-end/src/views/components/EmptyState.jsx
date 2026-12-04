export function EmptyState({ title, children, action, accent = 'acid' }) {
  return (
    <div className="empty-state" style={{ '--empty-accent': `var(--${accent})` }}>
      <div className="empty-glyph" aria-hidden="true">
        <span>+</span>
      </div>
      <p className="eyebrow" style={{ color: `var(--${accent})` }}>
        NO DATA
      </p>
      <h3>{title}</h3>
      {children ? <p className="empty-copy">{children}</p> : null}
      {action}
    </div>
  )
}
