// MODEL / SERVICE — persistência local (localStorage) e operações de dados.
import { normalizeReview, resolveAccent } from '../models/reviewModel.js'
import { makeId } from '../utils/id.js'

const KEYS = {
  users: 'neonoir.users.v1',
  reviews: 'neonoir.reviews.v1',
  session: 'neonoir.session.v1',
}

const CHANGE_EVENT = 'neonoir:change'
const STORAGE_VERSION = '2026-12-clean-v1'

let reviewsCache = null
let usersCache = null

const safeParse = (value, fallback) => {
  if (!value) return fallback
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

const readRaw = (key) => {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

const writeRaw = (key, value) => {
  try {
    window.localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

const removeRaw = (key) => {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Storage can be unavailable; the app still works for the current render.
  }
}

const hashPassword = (password) => {
  let hash = 2166136261
  const input = `neonoir::${password}`
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return `h${(hash >>> 0).toString(36)}`
}

const normalizeUser = (user) => ({
  id: user.id,
  codename: user.codename,
  email: user.email,
  passwordHash: user.passwordHash ?? '',
  createdAt: user.createdAt ?? new Date().toISOString(),
})

const prepareStorage = () => {
  const existingVersion = readRaw(`${KEYS.reviews}.seed`)
  if (existingVersion === STORAGE_VERSION) return

  // Migração: limpa qualquer base de demonstração e inicia o arquivo vazio.
  removeRaw(KEYS.reviews)
  removeRaw(KEYS.users)
  removeRaw(KEYS.session)

  writeRaw(KEYS.users, JSON.stringify([]))
  writeRaw(KEYS.reviews, JSON.stringify([]))
  writeRaw(`${KEYS.reviews}.seed`, STORAGE_VERSION)
  usersCache = []
  reviewsCache = []
}

const notify = () => {
  reviewsCache = null
  usersCache = null
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

const readUsers = () => {
  if (usersCache) return usersCache
  usersCache = safeParse(readRaw(KEYS.users), []).map(normalizeUser)
  return usersCache
}

const readReviews = () => {
  if (reviewsCache) return reviewsCache
  reviewsCache = safeParse(readRaw(KEYS.reviews), []).map(normalizeReview)
  return reviewsCache
}

const sanitizeUser = (user) => {
  if (!user) return null
  return {
    id: user.id,
    codename: user.codename,
    email: user.email,
    createdAt: user.createdAt,
  }
}

const getSession = () => {
  const session = safeParse(readRaw(KEYS.session), null)
  if (!session?.userId) return null
  const user = readUsers().find((item) => item.id === session.userId)
  if (!user) {
    removeRaw(KEYS.session)
    return null
  }
  return sanitizeUser(user)
}

const requireText = (value, field) => {
  if (!String(value ?? '').trim()) {
    throw new Error(`Preencha o campo ${field}.`)
  }
}

const init = () => {
  prepareStorage()
  reviewsCache = null
  usersCache = null
  readUsers()
  readReviews()
}

const subscribe = (listener) => {
  const handler = () => {
    reviewsCache = null
    usersCache = null
    listener()
  }
  window.addEventListener(CHANGE_EVENT, handler)
  window.addEventListener('storage', handler)
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler)
    window.removeEventListener('storage', handler)
  }
}

const register = ({ codename, email, password }) => {
  requireText(codename, 'codinome')
  requireText(email, 'e-mail')
  requireText(password, 'senha')

  const cleanCodename = codename.trim()
  const cleanEmail = email.trim().toLowerCase()

  if (cleanCodename.length < 3) {
    throw new Error('O codinome precisa ter ao menos 3 caracteres.')
  }
  if (!/^[a-zA-Z0-9_.-]+$/.test(cleanCodename)) {
    throw new Error('Use letras, números, ponto, hífen ou underline no codinome.')
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Informe um e-mail válido.')
  }
  if (String(password).length < 6) {
    throw new Error('A senha precisa ter ao menos 6 caracteres.')
  }

  const users = readUsers()
  if (users.some((user) => user.codename.toLowerCase() === cleanCodename.toLowerCase())) {
    throw new Error('Este codinome já está registrado no arquivo.')
  }
  if (users.some((user) => user.email.toLowerCase() === cleanEmail)) {
    throw new Error('Este e-mail já está registrado no arquivo.')
  }

  const user = normalizeUser({
    id: makeId('user'),
    codename: cleanCodename,
    email: cleanEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  })

  writeRaw(KEYS.users, JSON.stringify([...users, user]))
  writeRaw(KEYS.session, JSON.stringify({ userId: user.id }))
  notify()
  return sanitizeUser(user)
}

const login = ({ identity, password }) => {
  requireText(identity, 'codinome ou e-mail')
  requireText(password, 'senha')

  const normalized = identity.trim().toLowerCase()
  const user = readUsers().find(
    (item) =>
      item.codename.toLowerCase() === normalized ||
      item.email.toLowerCase() === normalized,
  )

  if (!user) {
    throw new Error('Credenciais não reconhecidas. Verifique codinome e senha.')
  }
  if (user.passwordHash !== hashPassword(password)) {
    throw new Error('Credenciais não reconhecidas. Verifique codinome e senha.')
  }

  writeRaw(KEYS.session, JSON.stringify({ userId: user.id }))
  notify()
  return sanitizeUser(user)
}

const logout = () => {
  removeRaw(KEYS.session)
  notify()
}

const addReview = (payload, user) => {
  if (!user) throw new Error('É necessário estar autenticado para registrar.')
  requireText(payload.title, 'título')
  requireText(payload.studio, 'estúdio/desenvolvedora')

  const year = Number(payload.year)
  const currentYear = new Date().getFullYear()
  if (!Number.isFinite(year) || year < 1900 || year > currentYear + 5) {
    throw new Error('Informe um ano de lançamento válido.')
  }
  const score = Number(payload.score)
  if (!Number.isFinite(score) || score < 0 || score > 10) {
    throw new Error('A nota deve estar entre 0.0 e 10.0.')
  }
  requireText(payload.review, 'review')

  const review = normalizeReview({
    ...payload,
    id: makeId('rev'),
    year,
    score: Math.round(score * 10) / 10,
    userId: user.id,
    userName: user.codename,
    createdAt: new Date().toISOString(),
    accent: payload.accent ?? resolveAccent(payload.category),
    featured: false,
    upvotes: [],
    comments: [],
  })

  writeRaw(KEYS.reviews, JSON.stringify([review, ...readReviews()]))
  notify()
  return review
}

const deleteReview = (reviewId, user) => {
  if (!user) throw new Error('É necessário estar autenticado.')
  const reviews = readReviews()
  const target = reviews.find((review) => review.id === reviewId)
  if (!target) throw new Error('Registro não encontrado.')
  if (target.userId !== user.id) {
    throw new Error('Você só pode excluir os seus próprios registros.')
  }
  writeRaw(
    KEYS.reviews,
    JSON.stringify(reviews.filter((review) => review.id !== reviewId)),
  )
  notify()
}

const toggleUpvote = (reviewId, userId) => {
  if (!userId) throw new Error('Entre para curtir uma transmissão.')
  const reviews = readReviews()
  const next = reviews.map((review) => {
    if (review.id !== reviewId) return review
    const hasVoted = review.upvotes.includes(userId)
    return {
      ...review,
      upvotes: hasVoted
        ? review.upvotes.filter((id) => id !== userId)
        : [...review.upvotes, userId],
    }
  })
  writeRaw(KEYS.reviews, JSON.stringify(next))
  notify()
}

const addComment = (reviewId, user, text) => {
  if (!user) throw new Error('Entre para comentar.')
  const clean = String(text ?? '').trim()
  if (!clean) throw new Error('Escreva um comentário antes de enviar.')
  if (clean.length > 1200) throw new Error('O comentário deve ter até 1200 caracteres.')

  const reviews = readReviews()
  const next = reviews.map((review) => {
    if (review.id !== reviewId) return review
    return {
      ...review,
      comments: [
        ...review.comments,
        {
          id: makeId('comment'),
          userId: user.id,
          userName: user.codename,
          text: clean,
          createdAt: new Date().toISOString(),
        },
      ],
    }
  })
  writeRaw(KEYS.reviews, JSON.stringify(next))
  notify()
  return next.find((review) => review.id === reviewId)
}

export const storageService = {
  init,
  subscribe,
  register,
  login,
  logout,
  getSession,
  getCurrentUser: getSession,
  getUsers: readUsers,
  getReviews: readReviews,
  getReviewsSnapshot: readReviews,
  getUsersSnapshot: readUsers,
  addReview,
  deleteReview,
  toggleUpvote,
  addComment,
}

export { hashPassword }
