import { useEffect, useRef, useState } from 'react'
import { Bell, CheckCheck } from 'lucide-react'
import { DashAlert, DashEmpty, DashLoading, toEnglishDigits } from './DashboardShared'
import { apiGet, apiPost } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'

const formatDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return date.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
  } catch {
    return date.toLocaleDateString('fa-IR')
  }
}

export default function NotificationsSection({ onRead }) {
  const { user } = useAuth()
  const userId = user?.userInfo?.id
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [marking, setMarking] = useState(false)
  const [tick, setTick] = useState(0)
  const initialUnreadRef = useRef([])
  const loadedRef = useRef(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    apiGet('/Auth/GetMyNotifications', { pageNumber: 1, pageSize: 10 })
      .then((data) => {
        if (!active) return
        const list = data?.items || []
        setItems(list)
        initialUnreadRef.current = list.filter((item) => !item.isRead).map((item) => item.id)
        loadedRef.current = true
      })
      .catch((err) => {
        if (active) setError(err?.message || 'خطا در دریافت پیام‌ها')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [tick])

  // Mark unread notifications as read when leaving the section (same as the official site).
  useEffect(
    () => () => {
      const ids = initialUnreadRef.current
      if (!ids?.length) return
      apiPost('/Auth/MarkAsRead', { notificationIds: ids, userId })
        .then(() => onRead?.())
        .catch(() => {})
    },
    [onRead, userId],
  )

  const handleMarkAll = async () => {
    const ids = items.filter((item) => !item.isRead).map((item) => item.id)
    if (ids.length === 0 || marking) return
    setMarking(true)
    try {
      await apiPost('/Auth/MarkAsRead', { notificationIds: ids, userId })
      setItems((prev) => prev.map((item) => (item.isRead ? item : { ...item, isRead: true })))
      initialUnreadRef.current = []
      onRead?.()
    } catch (err) {
      setError(err?.message || 'خطا در علامت‌گذاری پیام‌ها')
    } finally {
      setMarking(false)
    }
  }

  if (loading) return <DashLoading />
  if (error && items.length === 0) {
    return (
      <DashAlert>
        {error}
        <button type="button" className="dk-inline-action" onClick={() => setTick((v) => v + 1)}>
          تلاش دوباره
        </button>
      </DashAlert>
    )
  }

  const unreadCount = items.filter((item) => !item.isRead).length

  if (items.length === 0) {
    return (
      <DashEmpty
        icon={Bell}
        title="هیچ پیامی وجود ندارد"
        text="اعلان‌ها و پیام‌های کدکیپ در این بخش نمایش داده می‌شوند."
      />
    )
  }

  return (
    <div className="dk-notifications">
      <div className="dk-notifications__bar">
        <span>
          {unreadCount > 0 ? `${toEnglishDigits(unreadCount)} پیام خوانده‌نشده` : 'همه پیام‌ها خوانده شده‌اند'}
        </span>
        {unreadCount > 0 && (
          <button type="button" className="dk-btn dk-btn--ghost dk-btn--sm" onClick={handleMarkAll} disabled={marking}>
            <CheckCheck size={15} aria-hidden="true" />
            {marking ? 'در حال علامت‌گذاری...' : 'خواندن همه'}
          </button>
        )}
      </div>

      {error && <DashAlert>{error}</DashAlert>}

      <ul className="dk-notifications__list">
        {items.map((item) => (
          <li key={item.id} className={`dk-notification ${item.isRead ? 'is-read' : 'is-unread'}`}>
            <span className="dk-notification__dot" aria-hidden="true" />
            <div className="dk-notification__body">
              <h3>{item.title || 'پیام کدکیپ'}</h3>
              <p>{item.message}</p>
              <time className="dk-notification__date" dateTime={item.createDataTime || undefined}>
                {formatDate(item.createDataTime)}
              </time>
            </div>
            {!item.isRead && <span className="dk-notification__tag">جدید</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
