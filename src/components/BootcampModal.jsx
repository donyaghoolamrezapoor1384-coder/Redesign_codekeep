import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  BarChart3,
  CalendarClock,
  CalendarDays,
  Clock3,
  CreditCard,
  Headset,
  Info,
  MapPin,
  MonitorSmartphone,
  Navigation,
  Percent,
  Wallet,
  X,
} from 'lucide-react'

const formatNum = (value) => Number(value).toLocaleString('fa-IR')

export default function BootcampModal({ camp, onClose, onShowActive }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 50)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const nodes = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      const focusable = nodes ? Array.from(nodes).filter((node) => node.offsetParent !== null) : []
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus?.()
    }
  }, [onClose])

  if (!camp) return null

  const { details } = camp
  const pricing = details.pricing

  const handleContact = (event) => {
    event.preventDefault()
    onClose()
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', '#contact')
    }, 60)
  }

  const infoItems = [
    { icon: MonitorSmartphone, label: 'نوع برگزاری', value: details.format },
    { icon: BarChart3, label: 'سطح', value: details.level },
    { icon: Info, label: 'وضعیت', value: camp.status },
    { icon: CalendarDays, label: 'تاریخ شروع', value: details.startDate },
    {
      icon: Clock3,
      label: 'مدت زمان دوره',
      value: `${details.duration} · ${formatNum(details.hours)} ساعت`,
    },
    { icon: Headset, label: 'منتورینگ', value: details.mentoring },
    { icon: CalendarClock, label: 'زمان برگزاری کلاس‌ها', value: details.schedule, wide: true },
    {
      icon: MapPin,
      label: 'محل برگزاری',
      value: details.location,
      link: details.mapUrl,
      wide: true,
    },
  ]

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bootcamp-modal-title"
        ref={panelRef}
        style={{
          '--camp-accent': camp.accent,
          '--camp-soft': camp.accentSoft,
        }}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="بستن جزئیات دوره"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="modal-head">
          <div className="modal-logos">
            {camp.logos.map((logo) => (
              <span
                key={logo.alt}
                className={`bootcamp-logo bootcamp-logo--${logo.tone}`}
                title={logo.alt}
              >
                <img src={logo.src} alt={`لوگوی ${logo.alt}`} />
              </span>
            ))}
          </div>

          <div className="modal-head__text">
            <div className="modal-head__meta">
              <span className={`status-pill status-pill--${camp.statusTone}`}>
                <i aria-hidden="true" />
                {camp.status}
              </span>
              {camp.badge && <span className="modal-badge">{camp.badge}</span>}
            </div>
            <h2 id="bootcamp-modal-title">{camp.title}</h2>
            <p className="modal-subtitle">{camp.subtitle}</p>
          </div>
        </div>

        <p className="modal-tagline">{details.tagline}</p>

        <div className="modal-info-grid">
          {infoItems.map(({ icon: Icon, label, value, link, wide }) => (
            <div key={label} className={`modal-info ${wide ? 'modal-info--wide' : ''}`.trim()}>
              <span className="modal-info__icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div className="modal-info__text">
                <span className="modal-info__label">{label}</span>
                <span className="modal-info__value">
                  {value}
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="modal-map-link"
                    >
                      مسیریابی
                      <Navigation size={13} aria-hidden="true" />
                    </a>
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>

        {pricing ? (
          <div className="modal-pricing">
            <h3 className="modal-section-title">شرایط ثبت‌نام و پرداخت</h3>
            <div className="pricing-grid">
              <div className="pricing-card pricing-card--cash">
                <div className="pricing-card__head">
                  <span className="pricing-card__title">
                    <Wallet size={17} aria-hidden="true" />
                    پرداخت نقدی
                  </span>
                  <span className="discount-badge">
                    <Percent size={12} aria-hidden="true" />
                    {formatNum(pricing.discountPercent)}٪ تخفیف
                  </span>
                </div>
                <div className="pricing-card__prices">
                  <span className="price-original">{formatNum(pricing.cashOriginal)}</span>
                  <span className="price-final">
                    {formatNum(pricing.cashDiscounted)} <small>تومان</small>
                  </span>
                </div>
                <a href="#contact" className="btn btn--primary pricing-card__cta" onClick={handleContact}>
                  ثبت‌نام به روش نقدی
                </a>
              </div>

              <div className="pricing-card">
                <div className="pricing-card__head">
                  <span className="pricing-card__title">
                    <CreditCard size={17} aria-hidden="true" />
                    پرداخت اقساطی
                  </span>
                </div>
                <div className="pricing-card__prices">
                  <span className="price-final">
                    {formatNum(pricing.installmentTotal)} <small>تومان</small>
                  </span>
                </div>
                <p className="pricing-card__installment">
                  {formatNum(pricing.installmentCount)} قسط {formatNum(pricing.installmentAmount)}{' '}
                  تومانی
                </p>
                <a href="#contact" className="btn btn--ghost pricing-card__cta" onClick={handleContact}>
                  ثبت‌نام به روش قسطی
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="modal-closed" role="status">
            <span className="modal-closed__icon" aria-hidden="true">
              <Info size={22} />
            </span>
            <div className="modal-closed__text">
              <strong>این دوره در حال برگزاری است</strong>
              <p>
                ثبت‌نام در این دوره به پایان رسیده است. برای اطلاع از دوره‌های بعدی، با ما در ارتباط
                باشید.
              </p>
            </div>
            <button type="button" className="btn btn--primary btn--sm" onClick={onShowActive}>
              مشاهده بوت‌کمپ‌های فعال
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
