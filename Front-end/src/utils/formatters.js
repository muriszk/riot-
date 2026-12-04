// Apresentação de valores — usada pelos ViewModels ao preparar dados para a View.

export const padIndex = (value) => String(value).padStart(2, '0')

export const formatHudDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '----.--.-- // --:--'
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(
    date.getDate(),
  )} // ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export const formatShortDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export const excerpt = (text, max = 148) => {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean
}

export const splitParagraphs = (text) =>
  String(text ?? '')
    .split(/\n{2,}/)
    .filter(Boolean)
