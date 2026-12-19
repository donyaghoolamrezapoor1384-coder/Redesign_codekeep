const API_BASE = 'https://api.codekeep.ir/api'
const TOKEN_COOKIE = 'token'
const TOKEN_STORAGE_KEY = 'codekeep_token'
const TOKEN_MAX_AGE = 60 * 60 * 24 * 30

export function getToken() {
  if (typeof document === 'undefined') return ''
  const match = document.cookie.match(/(?:^|;\s*)token=([^;]*)/)
  if (match?.[1]) {
    try {
      return decodeURIComponent(match[1])
    } catch {
      return match[1]
    }
  }
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function saveToken(token) {
  if (typeof document === 'undefined' || !token) return
  document.cookie = `${TOKEN_COOKIE}=${encodeURIComponent(token)}; max-age=${TOKEN_MAX_AGE}; path=/; SameSite=Lax`
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } catch {
    /* storage is optional */
  }
}

export function clearToken() {
  if (typeof document === 'undefined') return
  document.cookie = `${TOKEN_COOKIE}=; max-age=0; path=/; SameSite=Lax`
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY)
  } catch {
    /* storage is optional */
  }
}

export async function apiRequest(path, { method = 'GET', body, params, auth = true } = {}) {
  const url = new URL(`${API_BASE}${path}`)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value)
    })
  }

  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کن')
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (response.status === 401) clearToken()

  if (!response.ok) {
    const error = new Error(payload?.message || 'خطایی رخ داده است')
    error.status = response.status
    error.payload = payload
    throw error
  }

  return payload
}

export async function apiGet(path, params) {
  const payload = await apiRequest(path, { method: 'GET', params })
  if (payload?.statusCode && payload.statusCode !== 200) {
    const error = new Error(payload.message || 'خطایی رخ داده است')
    error.status = payload.statusCode
    error.payload = payload
    throw error
  }
  return payload?.data
}

export async function apiPost(path, body) {
  const payload = await apiRequest(path, { method: 'POST', body })
  if (payload?.statusCode && payload.statusCode !== 200) {
    const error = new Error(payload.message || 'خطایی رخ داده است')
    error.status = payload.statusCode
    error.payload = payload
    throw error
  }
  return payload?.data
}

export { API_BASE }
