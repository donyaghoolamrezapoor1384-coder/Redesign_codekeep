import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Archive,
  Award,
  Bell,
  CircleUserRound,
  ClipboardList,
  ListChecks,
  LogOut,
  Menu,
  Presentation,
  ShieldAlert,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { apiGet } from '../../lib/api'
import { toEnglishDigits } from './DashboardShared'
import ProfileSection from './ProfileSection'
import NotificationsSection from './NotificationsSection'
import CoursesSection from './CoursesSection'
import WorkshopsSection from './WorkshopsSection'
import CertificatesSection from './CertificatesSection'
import VerifyCertificateSection from './VerifyCertificateSection'

const MENU_ITEMS = [
  {
    id: 'profile',
    title: 'اطلاعات کاربری',
    icon: CircleUserRound,
    description: 'اطلاعات شخصی و راه‌های ارتباطی حسابت را کامل کن.',
  },
  {
    id: 'notifications',
    title: 'پیام‌ها',
    icon: Bell,
    description: 'اعلان‌ها و پیام‌های کدکیپ برای تو.',
  },
  {
    id: 'active-courses',
    title: 'دوره‌های فعال',
    icon: ClipboardList,
    description: 'دوره‌هایی که در حال حاضر در آن‌ها ثبت‌نام کرده‌ای.',
  },
  {
    id: 'finished-courses',
    title: 'دوره‌های پایان یافته',
    icon: Archive,
    description: 'دوره‌هایی که با موفقیت به پایان رسانده‌ای.',
  },
  {
    id: 'workshops',
    title: 'ورکشاپ‌ها',
    icon: Presentation,
    description: 'ورکشاپ‌هایی که در آن‌ها شرکت کرده‌ای.',
  },
  {
    id: 'certificates',
    title: 'مدارک اخذ شده',
    icon: Award,
    description: 'مدارک و گواهی‌های پایان دوره تو.',
  },
  {
    id: 'verify-certificates',
    title: 'صحت سنجی مدرک',
    icon: ListChecks,
    description: 'اعتبار مدرک صادرشده توسط کدکیپ را بررسی کن.',
  },
]

const SECTION_IDS = MENU_ITEMS.map((item) => item.id)

function getSectionFromHash() {
  if (typeof window === 'undefined') return 'active-courses'
  const hash = window.location.hash
  if (!hash.startsWith('#dashboard/')) return 'active-courses'
  const raw = hash.slice('#dashboard/'.length).replace(/\/+$/, '')
  if (raw === 'verifycertificates') return 'verify-certificates'
  return SECTION_IDS.includes(raw) ? raw : 'active-courses'
}

export default function Dashboard({ onHome, onLoggedOut }) {
  const { user, loading, refreshUser } = useAuth()
  const [active, setActive] = useState(getSectionFromHash)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [logoutConfirm, setLogoutConfirm] = useState(false)
  const [unread, setUnread] = useState(0)
  const drawerCloseRef = useRef(null)
  const phone = user?.userInfo?.phoneNumber || ''

  const refreshUnread = useCallback(() => {
    apiGet('/Auth/GetMyNotifications', { pageNumber: 1, pageSize: 50 })
      .then((data) => {
        const items = data?.items || []
        setUnread(items.filter((item) => !item.isRead).length)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    refreshUnread()
  }, [refreshUnread, user?.userInfo?.id])

  // Keep the active section in sync with browser back/forward and manual hash changes.
  useEffect(() => {
    const sync = () => setActive(getSectionFromHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  // Drawer: scroll lock, Escape and initial focus.
  useEffect(() => {
    if (!drawerOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => drawerCloseRef.current?.focus(), 60)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setDrawerOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [drawerOpen])

  // Logout confirmation: scroll lock + Escape.
  useEffect(() => {
    if (!logoutConfirm) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setLogoutConfirm(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [logoutConfirm])

  const goToSection = (id) => {
    const hash = id === 'active-courses' ? '#dashboard' : `#dashboard/${id}`
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    setActive(id)
    setDrawerOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const meta = MENU_ITEMS.find((item) => item.id === active) || MENU_ITEMS[2]

  const renderMenu = () => (
    <>
      <div className="dashboard__user">
        <span className="dashboard__avatar" aria-hidden="true">
          <CircleUserRound size={40} />
        </span>
        <p className="dashboard__phone" dir="ltr">
          {phone || '—'}
        </p>
      </div>
      <nav className="dashboard__menu" aria-label="منوی داشبورد">
        {MENU_ITEMS.map(({ id, title, icon: Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              type="button"
              className={`dk-menu-item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => goToSection(id)}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{title}</span>
              {id === 'notifications' && unread > 0 && (
                <span className="dk-menu-item__badge" aria-label={`${toEnglishDigits(unread)} پیام خوانده‌نشده`}>
                  {toEnglishDigits(unread)}
                </span>
              )}
            </button>
          )
        })}
        <span className="dk-menu-divider" aria-hidden="true" />
        <button
          type="button"
          className="dk-menu-item dk-menu-item--logout"
          onClick={() => {
            setDrawerOpen(false)
            setLogoutConfirm(true)
          }}
        >
          <LogOut size={20} aria-hidden="true" />
          <span>خروج</span>
        </button>
      </nav>
    </>
  )

  const renderSection = () => {
    switch (active) {
      case 'profile':
        return <ProfileSection />
      case 'notifications':
        return <NotificationsSection onRead={refreshUnread} />
      case 'finished-courses':
        return <CoursesSection mode="finished" onGoHome={onHome} />
      case 'workshops':
        return <WorkshopsSection onGoHome={onHome} />
      case 'certificates':
        return <CertificatesSection />
      case 'verify-certificates':
        return <VerifyCertificateSection />
      case 'active-courses':
      default:
        return <CoursesSection mode="active" onGoHome={onHome} />
    }
  }

  if (loading && !user) {
    return (
      <section className="dashboard">
        <div className="container">
          <div className="dashboard__loading" role="status" aria-live="polite">
            در حال بارگذاری داشبورد...
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="dashboard">
      <div className="container">
        <div className="dashboard__mobilebar">
          <button
            type="button"
            className="dashboard__menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="باز کردن منوی داشبورد"
            aria-expanded={drawerOpen}
          >
            <Menu size={20} aria-hidden="true" />
            منو
          </button>
          <span className="dashboard__mobilebar-title">داشبورد کدکیپ</span>
          <button type="button" className="dashboard__home-btn" onClick={() => onHome?.('home')}>
            بازگشت به سایت
          </button>
        </div>

        <div className="dashboard__shell">
          <aside className="dashboard__sidebar" aria-label="داشبورد کاربری">
            {renderMenu()}
          </aside>

          <div className="dashboard__content">
            <header className="dk-section-head">
              <div>
                <span className="dk-section-eyebrow">پنل کاربری کدکیپ</span>
                <h1>{meta.title}</h1>
                <p>{meta.description}</p>
              </div>
              <button type="button" className="dk-home-link" onClick={() => onHome?.('home')}>
                بازگشت به صفحه اصلی
              </button>
            </header>
            <div className="dk-section-body">{renderSection()}</div>
          </div>
        </div>
      </div>

      {drawerOpen &&
        createPortal(
          <div
            className="dk-drawer-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setDrawerOpen(false)
            }}
          >
            <aside className="dk-drawer" role="dialog" aria-modal="true" aria-label="منوی داشبورد">
              <div className="dk-drawer__head">
                <h2>کدکیپ</h2>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  className="dk-modal__close dk-modal__close--static"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="بستن منو"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              {renderMenu()}
            </aside>
          </div>,
          document.body,
        )}

      {logoutConfirm &&
        createPortal(
          <div
            className="dk-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setLogoutConfirm(false)
            }}
          >
            <div className="dk-modal dk-modal--confirm" role="dialog" aria-modal="true" aria-labelledby="dk-logout-title">
              <span className="dk-modal__icon dk-modal__icon--danger" aria-hidden="true">
                <ShieldAlert size={24} />
              </span>
              <h2 id="dk-logout-title">خروج از حساب کاربری</h2>
              <p className="dk-modal__sub">آیا مطمئن هستید که می‌خواهید خارج شوید؟</p>
              <div className="dk-modal__actions">
                <button type="button" className="dk-btn dk-btn--primary" onClick={() => onLoggedOut?.()}>
                  بله، خارج شو
                </button>
                <button type="button" className="dk-btn dk-btn--ghost" onClick={() => setLogoutConfirm(false)}>
                  خیر
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
