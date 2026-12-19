import { useCallback, useMemo, useState } from 'react'
import { ArrowLeft, BarChart3, Clock3, Layers3, SearchX, X } from 'lucide-react'
import { bootcamps } from '../data/content'
import { bootcampDetails } from '../data/bootcampDetails'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import BootcampModal from './BootcampModal'

const metaIcons = {
  Clock3,
  BarChart3,
  Layers3,
}

const allCamps = bootcamps.map((camp) => ({
  ...camp,
  details: bootcampDetails[camp.id],
}))

export default function Bootcamps({ query = '', onClearSearch }) {
  const [selectedCamp, setSelectedCamp] = useState(null)
  const [activeOnly, setActiveOnly] = useState(false)

  const normalized = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    return allCamps.filter((camp) => {
      if (activeOnly && !camp.details?.pricing) return false
      if (!normalized) return true

      const haystack = [
        camp.title,
        camp.subtitle,
        camp.description,
        camp.id,
        camp.watermark,
        camp.status,
        camp.details?.schedule,
        camp.details?.location,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalized)
    })
  }, [normalized, activeOnly])

  const closeModal = useCallback(() => setSelectedCamp(null), [])

  const clearFilters = () => {
    setActiveOnly(false)
    onClearSearch?.()
  }

  const handleShowActive = useCallback(() => {
    setSelectedCamp(null)
    setActiveOnly(true)
    onClearSearch?.()
    window.requestAnimationFrame(() => {
      document.getElementById('bootcamps')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [onClearSearch])

  const resultCount = filtered.length.toLocaleString('fa-IR')

  return (
    <section className="section bootcamps" id="bootcamps">
      <div className="bootcamps__glow" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="بوت‌کمپ‌های تخصصی"
            title={
              <>
                مسیرت را انتخاب کن، <span className="text-accent">مهارت</span> بساز
              </>
            }
            description="هشت مسیر جامع و پروژه‌محور با به‌روزترین ابزارهای بازار کار؛ از اولین خط کد تا ساخت نمونه‌کار حرفه‌ای همراهت هستیم."
          />
        </Reveal>

        {(activeOnly || normalized) && (
          <div className="bootcamps__search-info" role="status">
            <span>
              {normalized ? (
                <>
                  نتیجه جستجو برای «<strong>{query}</strong>»{activeOnly ? ' در بوت‌کمپ‌های فعال' : ''}:{' '}
                  {resultCount} بوت‌کمپ
                </>
              ) : (
                <>نمایش بوت‌کمپ‌های فعال (در حال ثبت‌نام): {resultCount} بوت‌کمپ</>
              )}
            </span>
            <button type="button" onClick={clearFilters}>
              <X size={14} aria-hidden="true" />
              حذف فیلتر
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bootcamps__empty">
            <SearchX size={34} aria-hidden="true" />
            <h3>بوت‌کمپی با این عنوان پیدا نشد</h3>
            <p>می‌توانی عبارت دیگری مثل «پایتون»، «فرانت‌اند» یا «فیگما» را جستجو کنی.</p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={clearFilters}>
              نمایش همه بوت‌کمپ‌ها
            </button>
          </div>
        ) : (
          <div className="bootcamps-grid">
            {filtered.map((camp, index) => (
              <Reveal
                key={camp.id}
                delay={index * 80}
                className={`bootcamp-card bootcamp-card--${camp.id}`}
                style={{
                  '--camp-accent': camp.accent,
                  '--camp-soft': camp.accentSoft,
                }}
              >
                <div className="bootcamp-card__media">
                  <span className="bootcamp-card__watermark" aria-hidden="true">
                    {camp.watermark}
                  </span>
                  <div className="bootcamp-card__shape" aria-hidden="true" />
                  <div
                    className={`bootcamp-card__logos ${
                      camp.logos.length > 2 ? 'bootcamp-card__logos--triple' : ''
                    }`}
                  >
                    {camp.logos.map((logo) => (
                      <span
                        key={logo.alt}
                        className={`bootcamp-logo bootcamp-logo--${logo.tone}`}
                        title={logo.alt}
                      >
                        <img src={logo.src} alt={`لوگوی ${logo.alt}`} loading="lazy" />
                      </span>
                    ))}
                  </div>
                  {camp.badge && <span className="bootcamp-card__badge">{camp.badge}</span>}
                </div>

                <div className="bootcamp-card__body">
                  <div className="bootcamp-card__top">
                    <span className={`status-pill status-pill--${camp.statusTone}`}>
                      <i aria-hidden="true" />
                      {camp.status}
                    </span>
                    <span className="bootcamp-card__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="bootcamp-card__title">{camp.title}</h3>
                  <p className="bootcamp-card__subtitle">{camp.subtitle}</p>
                  <p className="bootcamp-card__desc">{camp.description}</p>

                  <div className="bootcamp-card__meta">
                    {camp.meta.map((item) => {
                      const Icon = metaIcons[item.icon]
                      return (
                        <span key={item.label} className="meta-chip">
                          {Icon && <Icon size={15} aria-hidden="true" />}
                          {item.label}
                        </span>
                      )
                    })}
                  </div>

                  <div className="bootcamp-card__foot">
                    <button
                      type="button"
                      className="bootcamp-card__cta"
                      onClick={() => setSelectedCamp(camp)}
                    >
                      {camp.details?.pricing ? 'ثبت‌نام در بوت‌کمپ' : 'مشاهده اطلاعات دوره'}
                      <ArrowLeft size={17} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="bootcamp-card__link"
                      onClick={() => setSelectedCamp(camp)}
                    >
                      جزئیات بیشتر
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {selectedCamp && (
        <BootcampModal camp={selectedCamp} onClose={closeModal} onShowActive={handleShowActive} />
      )}
    </section>
  )
}
