import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Maximize2,
  MonitorPlay,
  X,
} from 'lucide-react'
import { pastCourses } from '../data/pastCourses'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

const formatFa = (value) => Number(value).toLocaleString('fa-IR')

function PastLightbox({ activeIndex, onClose, onSelect, onNavigate }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const isOpen = activeIndex !== null

  useEffect(() => {
    if (!isOpen) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(1)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(-1)
        return
      }

      if (event.key !== 'Tab') return

      const nodes = panelRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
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
  }, [isOpen, onNavigate, onClose])

  if (!isOpen) return null

  const course = pastCourses[activeIndex]

  return createPortal(
    <div
      className="past-lightbox"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="past-lightbox__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="past-lightbox-title"
        ref={panelRef}
        style={{ '--past-accent': course.accent, '--past-soft': course.accentSoft }}
      >
        <div className="past-lightbox__bar">
          <div className="past-lightbox__chips">
            <span className={`past-chip past-chip--kind${course.mode === 'آنلاین' ? ' is-online' : ''}`}>
              {course.kind === 'سمینار' ? (
                <MonitorPlay size={13} aria-hidden="true" />
              ) : (
                <Images size={13} aria-hidden="true" />
              )}
              {course.kind}
            </span>
            <span className="past-chip past-chip--date">
              <CalendarDays size={13} aria-hidden="true" />
              {course.date}
            </span>
          </div>

          <span className="past-lightbox__counter">
            تصویر {formatFa(activeIndex + 1)} از {formatFa(pastCourses.length)}
          </span>

          <button
            ref={closeRef}
            type="button"
            className="past-lightbox__close"
            onClick={onClose}
            aria-label="بستن گالری تصاویر"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="past-lightbox__stage">
          <button
            type="button"
            className="past-lightbox__arrow past-lightbox__arrow--prev"
            onClick={() => onNavigate(-1)}
            aria-label="تصویر قبلی"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>

          <img
            key={course.id}
            className="past-lightbox__image"
            src={course.image}
            alt={course.alt}
          />

          <button
            type="button"
            className="past-lightbox__arrow past-lightbox__arrow--next"
            onClick={() => onNavigate(1)}
            aria-label="تصویر بعدی"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="past-lightbox__caption">
          <div>
            <h3 id="past-lightbox-title">{course.title}</h3>
            <p>
              <MapPin size={14} aria-hidden="true" />
              {course.location}
            </p>
          </div>

          <div className="past-lightbox__thumbs" aria-label="انتخاب تصویر">
            {pastCourses.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`past-lightbox__thumb${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => onSelect(index)}
                aria-label={`نمایش تصویر ${item.title}، ${item.date}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <img src={item.image} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function PastCourses() {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const navigateLightbox = useCallback((delta) => {
    setActiveIndex((current) =>
      current === null ? null : (current + delta + pastCourses.length) % pastCourses.length,
    )
  }, [])

  const bootcampCount = pastCourses.filter((course) => course.kind === 'بوت‌کمپ').length
  const seminarCount = pastCourses.filter((course) => course.kind === 'سمینار').length

  const stats = [
    { value: pastCourses.length, label: 'رویداد برگزارشده' },
    { value: bootcampCount, label: 'بوت‌کمپ' },
    { value: seminarCount, label: 'سمینار' },
  ]

  return (
    <section className="section past-courses" id="past-courses">
      <span className="past-courses__glow" aria-hidden="true" />
      <span className="past-courses__grid" aria-hidden="true" />

      <div className="container">
        <div className="past-courses__head">
          <Reveal className="past-courses__heading">
            <SectionHeading
              align="start"
              eyebrow="آرشیو رویدادها"
              title={
                <>
                  دوره‌های <span className="text-accent">برگزارشده</span>
                </>
              }
              description="لحظه‌های واقعی کلاس‌ها، بوت‌کمپ‌ها و سمینارهای کدکیپ در شیراز؛ از جلسات حضوری کالیگ تا رویدادهای آنلاین با همکاری دانشگاه شیراز."
            />
          </Reveal>

          <Reveal className="past-courses__stats" delay={140}>
            {stats.map((stat) => (
              <div key={stat.label} className="past-stat">
                <strong>{formatFa(stat.value)}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="past-grid">
          {pastCourses.map((course, index) => (
            <Reveal
              as="article"
              key={course.id}
              delay={index * 70}
              className={`past-card past-card--${course.layout}`}
              style={{
                '--past-accent': course.accent,
                '--past-soft': course.accentSoft,
              }}
            >
              <span className="past-card__media">
                <img
                  src={course.image}
                  alt={course.alt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: course.position }}
                />
                <span className="past-card__shade" aria-hidden="true" />
              </span>

              <span className="past-card__top" aria-hidden="true">
                <span className="past-chip past-chip--date">
                  <CalendarDays size={13} />
                  {course.date}
                </span>
                <span
                  className={`past-chip past-chip--kind${course.mode === 'آنلاین' ? ' is-online' : ''}`}
                >
                  {course.kind === 'سمینار' ? <MonitorPlay size={13} /> : <Images size={13} />}
                  {course.kind}
                </span>
              </span>

              <span className="past-card__bottom" aria-hidden="true">
                <span className="past-card__title">{course.title}</span>
                <span className="past-card__meta">
                  <MapPin size={14} />
                  {course.location}
                </span>
              </span>

              <button
                type="button"
                className="past-card__open"
                onClick={() => setActiveIndex(index)}
                aria-label={`مشاهده تصویر ${course.title}، ${course.date}`}
              >
                <span className="past-card__open-icon" aria-hidden="true">
                  <Maximize2 size={17} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <PastLightbox
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onSelect={setActiveIndex}
        onNavigate={navigateLightbox}
      />
    </section>
  )
}
