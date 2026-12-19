import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { apiGet, clearToken, getToken, saveToken } from '../lib/api'

const AuthContext = createContext(null)

function normalizeUser(data, fallbackPhone = '') {
  if (!data) {
    return fallbackPhone ? { userInfo: { phoneNumber: fallbackPhone } } : null
  }
  const userInfo = data.userInfo || {}
  return {
    ...data,
    userInfo: {
      ...userInfo,
      phoneNumber: userInfo.phoneNumber || fallbackPhone || '',
    },
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(getToken()))
  const [error, setError] = useState('')

  const fetchUser = useCallback(async (fallbackPhone = '') => {
    try {
      const data = await apiGet('/Auth/GetUserInfo')
      setUser(normalizeUser(data, fallbackPhone))
      setError('')
      return data
    } catch (err) {
      if (err.status === 401 || /توکن/.test(err.message || '')) {
        clearToken()
        setUser(null)
      }
      setError(err.message || 'خطا در دریافت اطلاعات کاربری')
      return null
    }
  }, [])

  useEffect(() => {
    let active = true
    if (!getToken()) {
      setLoading(false)
      return undefined
    }
    setLoading(true)
    fetchUser().finally(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [fetchUser])

  const login = useCallback(
    async (token, phone = '') => {
      if (token) saveToken(token)
      setError('')
      setUser(normalizeUser(null, phone))
      setLoading(false)
      await fetchUser(phone)
    },
    [fetchUser],
  )

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
    setError('')
  }, [])

  const value = useMemo(
    () => ({ user, loading, error, login, logout, refreshUser: fetchUser, setUser }),
    [user, loading, error, login, logout, fetchUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
