import { useEffect, useRef, useState } from 'react'
import { CircleUserRound, LogIn, Menu, Moon, Search, Sun, UserPlus, X } from 'lucide-react'
import Logo from './ui/Logo'
import { navLinks } from '../data/content'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export default function Header({ onSearch, activeQuery = '', onOpenAuth, onOpenDashboard, onLogout }) {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState(activeQuery)
  const inputRef = useRef(null)

  const phone = user?.userInfo?.phoneNumber || ''

  useEffect(() => {
    setQuery(activeQuery)
  }, [activeQuery])

  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60)
      return () => window.clearTimeout(id)
    }
    return undefined
  }, [searchOpen])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenus = () => setMobileOpen(false)

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    onSearch?.(query.trim())
    setSearchOpen(false)
    setMobileOpen(false)
    window.requestAnimationFrame(() => {
      document.getElementById('bootcamps')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const clearSearch = () => {
    setQuery('')
    onSearch?.('')
  }

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-pill">
          <Logo />

          <nav className="header-nav" aria-label="ناوبری اصلی">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="header-nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`icon-btn ${searchOpen ? 'is-active' : ''}`}
              aria-label={searchOpen ? 'بستن جستجو' : 'جستجو'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            {user ? (
              <div className="header-user">
                <span className="header-user-phone" dir="ltr">
                  {phone || 'حساب من'}
                </span>
                <button
                  type="button"
                  className="header-avatar-btn"
                  onClick={() => {
                    closeMenus()
                    onOpenDashboard?.()
                  }}
                  aria-label="ورود به داشبورد کاربری"
                  title="داشبورد"
                >
                  <CircleUserRound size={24} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className="header-action-link header-action-link--login"
                  onClick={() => {
                    closeMenus()
                    onOpenAuth?.()
                  }}
                >
                  <LogIn size={16} aria-hidden="true" />
                  <span>ورود</span>
                </button>

                <button
                  type="button"
                  className="btn btn--primary btn--sm header-action-link--signup"
                  aria-haspopup="dialog"
                  onClick={() => {
                    closeMenus()
                    onOpenAuth?.()
                  }}
                >
                  <UserPlus size={16} aria-hidden="true" />
                  <span>ثبت‌نام</span>
                </button>
              </>
            )}

            <button
              type="button"
              className="icon-btn theme-toggle"
              aria-label={theme === 'dark' ? 'فعال‌سازی حالت روشن' : 'فعال‌سازی حالت تاریک'}
              title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn header-menu-btn"
              aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <form className="search-panel__form" role="search" onSubmit={handleSearchSubmit}>
              <Search size={18} aria-hidden="true" className="search-panel__icon" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی بوت‌کمپ؛ مثلاً پایتون، فرانت‌اند، فیگما…"
                aria-label="جستجو در بوت‌کمپ‌ها"
              />
              {query && (
                <button type="button" className="search-panel__clear" onClick={clearSearch}>
                  پاک کردن
                </button>
              )}
              <button type="submit" className="btn btn--primary btn--sm">
                جستجو
              </button>
            </form>
          </div>
        )}

        {mobileOpen && (
          <div className="mobile-menu">
            <nav className="mobile-menu__nav" aria-label="ناوبری موبایل">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenus}>
                  {link.label}
                </a>
              ))}
            </nav>
            {user ? (
              <>
                <div className="mobile-menu__user">
                  <span className="mobile-menu__user-label">حساب کدکیپ</span>
                  <strong dir="ltr">{phone || '—'}</strong>
                </div>
                <div className="mobile-menu__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm mobile-menu__action"
                    onClick={() => {
                      closeMenus()
                      onOpenDashboard?.()
                    }}
                  >
                    داشبورد من
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm mobile-menu__action"
                    onClick={() => {
                      closeMenus()
                      onLogout?.()
                    }}
                  >
                    خروج
                  </button>
                </div>
              </>
            ) : (
              <div className="mobile-menu__actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm mobile-menu__action"
                  onClick={() => {
                    closeMenus()
                    onOpenAuth?.()
                  }}
                >
                  ورود
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--sm mobile-menu__action"
                  aria-haspopup="dialog"
                  onClick={() => {
                    closeMenus()
                    onOpenAuth?.()
                  }}
                >
                  ثبت‌نام رایگان
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
