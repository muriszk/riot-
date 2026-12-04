export function HexBadge({ children, accent = 'acid', filled = false }) {
  return (
    <span
      className={`hex-badge ${filled ? 'is-filled' : ''}`}
      style={{ '--badge-color': `var(--${accent})` }}
    >
      <span className="hex-mark" aria-hidden="true" />
      {children}
    </span>
  )
}

export function HexIcon({ accent = 'acid', label }) {
  return (
    <span
      className="hex-icon"
      style={{ '--badge-color': `var(--${accent})` }}
      aria-hidden="true"
      title={label}
    >
      <span />
    </span>
  )
}
