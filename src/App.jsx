import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Bootcamps from './components/Bootcamps'
import Workshops from './components/Workshops'
import FaqTestimonials from './components/FaqTestimonials'
import InstagramBanner from './components/InstagramBanner'
import PastCourses from './components/PastCourses'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import FooterInfoModal from './components/FooterInfoModal'
import Dashboard from './components/dashboard/Dashboard'
import { AuthProvider, useAuth } from './context/AuthContext'
import { getToken } from './lib/api'

function getViewFromHash() {
  if (typeof window === 'undefined') return 'home'
  return window.location.hash.startsWith('#dashboard') && getToken() ? 'dashboard' : 'home'
}

function AppShell() {
  const { user, loading: authLoading, login, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [authOpen, setAuthOpen] = useState(false)
  const [rulesOpen, setRulesOpen] = useState(false)
  const [view, setView] = useState(getViewFromHash)
  const viewRef = useRef(view)
  const homeScrollRef = useRef(0)
  viewRef.current = view

  // Sync the dashboard view with browser back/forward and hash navigation.
  useEffect(() => {
    const sync = () => {
      const wantsDashboard = window.location.hash.startsWith('#dashboard')
      if (wantsDashboard && getToken()) {
        setView('dashboard')
        return
      }
      if (wantsDashboard) {
        window.history.replaceState(null, '', '#home')
        setView('home')
        return
      }
      if (viewRef.current === 'dashboard') {
        setView('home')
        window.requestAnimationFrame(() => window.scrollTo(0, homeScrollRef.current || 0))
      }
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  // If the dashboard is open without an authenticated user, go back home.
  useEffect(() => {
    if (view === 'dashboard' && !authLoading && !user) {
      if (window.location.hash.startsWith('#dashboard')) {
        window.history.replaceState(null, '', '#home')
      }
      setView('home')
    }
  }, [view, authLoading, user])

  const openDashboard = useCallback((section = '') => {
    if (!getToken()) {
      setAuthOpen(true)
      return
    }
    if (viewRef.current !== 'dashboard') homeScrollRef.current = window.scrollY
    const hash = section ? `#dashboard/${section}` : '#dashboard'
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    setView('dashboard')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const goHome = useCallback((anchor) => {
    const hasAnchor = anchor && anchor !== 'home' && anchor !== 'top'
    window.history.pushState(null, '', hasAnchor ? `#${anchor}` : '#home')
    setView('home')
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (hasAnchor) {
          document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: homeScrollRef.current || 0, behavior: 'auto' })
        }
      })
    })
  }, [])

  const handleAuthSuccess = useCallback(
    (token, phone) => {
      setAuthOpen(false)
      login(token, phone)
      openDashboard()
    },
    [login, openDashboard],
  )

  const handleLogout = useCallback(() => {
    logout()
    goHome('home')
  }, [logout, goHome])

  const showDashboard = view === 'dashboard' && (user || authLoading)

  return (
    <div className="page">
      <Header
        onSearch={setSearchQuery}
        activeQuery={searchQuery}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenDashboard={() => openDashboard()}
        onLogout={handleLogout}
      />

      {showDashboard ? (
        <main>
          <Dashboard onHome={goHome} onLoggedOut={handleLogout} />
        </main>
      ) : (
        <>
          <main>
            <Hero />
            <Stats />
            <Features />
            <Bootcamps query={searchQuery} onClearSearch={() => setSearchQuery('')} />
            <Workshops />
            <FaqTestimonials />
            <PastCourses />
            <InstagramBanner />
          </main>
          <Footer />
          <FooterInfoModal type={rulesOpen ? 'rules' : null} onClose={() => setRulesOpen(false)} />
        </>
      )}

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
        onOpenRules={() => {
          setAuthOpen(false)
          setRulesOpen(true)
        }}
      />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}
