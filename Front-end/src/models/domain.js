// MODEL — constantes e regras de domínio da aplicação.

export const COVER_PRESETS = [
  {
    id: 'night-city',
    label: 'Night City',
    url: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'neon-rain',
    label: 'Neon Rain',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'analog-noir',
    label: 'Analog Noir',
    url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'concrete',
    label: 'Concrete Maze',
    url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'orbit',
    label: 'Orbital Void',
    url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'signal',
    label: 'Data Signal',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80',
  },
]

export const CATEGORIES = ['Anime', 'Filme', 'Jogo']
export const STATUSES = ['Concluído', 'Em andamento', 'Na lista']
export const BADGES = ['Netrunner', 'Distopia', 'Mecha', 'Noir', 'Ação', 'Ficção']

export const ACCENTS = {
  acid: '#FF7EE3',
  crimson: '#C724B1',
  magenta: '#B06BE0',
  amber: '#FF5ECB',
}

export const CATEGORY_ACCENT = {
  Anime: 'crimson',
  Filme: 'amber',
  Jogo: 'magenta',
}

export const CATEGORY_COLORS = {
  Anime: ACCENTS.crimson,
  Filme: ACCENTS.amber,
  Jogo: ACCENTS.magenta,
}

export const STATUS_CLASS = {
  Concluído: 'is-done',
  'Em andamento': 'is-progress',
  'Na lista': 'is-backlog',
}

export const FILTERS = ['Todos', ...CATEGORIES]

export const CATALOG_TABS = [
  { id: 'todos', label: 'TODOS', category: null },
  { id: 'anime', label: 'ANIMES CYBERPUNK', category: 'Anime' },
  { id: 'jogo', label: 'JOGOS CYBERPUNK', category: 'Jogo' },
  { id: 'filme', label: 'FILMES', category: 'Filme' },
]

export const FEED_CATEGORY_BARS = [
  { label: 'ANIME', accent: 'crimson' },
  { label: 'FILME', accent: 'amber' },
  { label: 'JOGO', accent: 'magenta' },
]
