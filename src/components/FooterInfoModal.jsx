import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Cookie,
  CreditCard,
  Database,
  ExternalLink,
  FileText,
  Headset,
  Instagram,
  LifeBuoy,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react'
import { footerInfoContent } from '../data/footerInfo'

const iconMap = {
  BadgeCheck,
  CalendarCheck,
  Cookie,
  CreditCard,
  Database,
  FileText,
  Headset,
  Instagram,
  LifeBuoy,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
}

const getIcon = (name) => iconMap[name] || FileText

function ChannelItem({ channel }) {
  const Icon = getIcon(channel.icon)
  const ValueTag = channel.href ? 'a' : 'span'
  const valueProps = channel.href
    ? {
        href: channel.href,
        ...(channel.external ? { target: '_blank', rel: 'noreferrer noopener' } : {}),
      }
    : {}

  return (
    <li className={`footer-info-channel ${channel.href ? 'is-link' : ''}`.trim()}>
      <span className="footer-info-channel__icon" aria-hidden="true">
        <Icon size={18} />
      </span>
      <span className="footer-info-channel__text">
        <span className="footer-info-channel__label">{channel.label}</span>
        <ValueTag
          className="footer-info-channel__value"
          dir={channel.ltr ? 'ltr' : undefined}
          {...valueProps}
        >
          {channel.value}
          {channel.external && (
            <ExternalLink size={13} aria-hidden="true" className="footer-info-channel__ext" />
          )}
        </ValueTag>
      </span>
    </li>
  )
}

export default function FooterInfoModal({ type, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const content = type ? footerInfoContent[type] : null

  useEffect(() => {
    if (!type) return undefined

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
  }, [type, onClose])

  if (!content) return null

  const HeaderIcon = getIcon(content.icon)
  const PrimaryIcon = content.primaryAction ? getIcon(content.primaryAction.icon) : null

  return createPortal(
    <div
      className="modal-backdrop footer-info-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel footer-info-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="footer-info-title"
        aria-describedby="footer-info-desc"
        style={{
          '--camp-accent': content.accent,
          '--camp-soft': content.accentSoft,
          '--info-accent': content.accent,
          '--info-soft': content.accentSoft,
        }}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={`بستن ${content.title}`}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="footer-info-head">
          <span className="footer-info-head__icon" aria-hidden="true">
            <HeaderIcon size={24} />
          </span>
          <div className="footer-info-head__text">
            <span className="footer-info-eyebrow">{content.eyebrow}</span>
            <h2 id="footer-info-title">{content.title}</h2>
          </div>
        </div>

        <p id="footer-info-desc" className="footer-info-desc">
          {content.description}
        </p>

        {content.primaryAction && (
          <a
            className="btn btn--primary footer-info-primary"
            href={content.primaryAction.href}
            target="_blank"
            rel="noreferrer noopener"
          >
            {PrimaryIcon && <PrimaryIcon size={17} aria-hidden="true" />}
            {content.primaryAction.label}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}

        {content.topics && (
          <ul className="footer-info-topics">
            {content.topics.map((topic) => (
              <li key={topic}>
                <CheckCircle2 size={15} aria-hidden="true" />
                {topic}
              </li>
            ))}
          </ul>
        )}

        {content.channels && (
          <ul className="footer-info-channels">
            {content.channels.map((channel) => (
              <ChannelItem key={channel.label} channel={channel} />
            ))}
          </ul>
        )}

        {content.sections && (
          <ol className="footer-info-sections">
            {content.sections.map((section, index) => {
              const SectionIcon = getIcon(section.icon)
              return (
                <li key={section.title} className="footer-info-section">
                  <span className="footer-info-section__icon" aria-hidden="true">
                    <SectionIcon size={18} />
                  </span>
                  <div className="footer-info-section__text">
                    <h3>
                      <span className="footer-info-section__num">
                        {String(index + 1).toLocaleString('fa-IR')}
                      </span>
                      {section.title}
                    </h3>
                    <p>{section.body}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        )}

        {content.note && (
          <p className="footer-info-note">
            <LifeBuoy size={15} aria-hidden="true" />
            {content.note}
          </p>
        )}
      </div>
    </div>,
    document.body,
  )
}
