import { useEffect, useState } from 'react'

export function CoverImage({ src, alt, className = '', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  return (
    <div className={`cover-image ${className}`.trim()}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cover-fallback" aria-hidden="true">
          <span>NO SIGNAL</span>
          <span className="cover-fallback-code">// 0x7F4A</span>
        </div>
      )}
      <div className="cover-scanlines" aria-hidden="true" />
    </div>
  )
}
