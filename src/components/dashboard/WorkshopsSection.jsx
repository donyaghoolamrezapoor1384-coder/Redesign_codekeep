import { Presentation, ArrowUpLeft, CreditCard } from 'lucide-react'
import { DashAlert, DashEmpty, DashLoading } from './DashboardShared'
import { apiGet } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useSectionData } from './useSectionData'
import { getWorkshopInfo } from '../../data/dashboard'

export default function WorkshopsSection({ onGoHome }) {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.userInfo?.id
  const { data, loading, error, reload } = useSectionData(
    () => apiGet(`/Seminars/user-seminars/${userId}`),
    [userId],
    Boolean(userId),
  )

  if (authLoading || (userId && loading)) return <DashLoading />
  if (error) {
    return (
      <DashAlert>
        {error}
        <button type="button" className="dk-inline-action" onClick={reload}>
          تلاش دوباره
        </button>
      </DashAlert>
    )
  }

  const seminars = data?.seminars || (Array.isArray(data) ? data : [])

  if (seminars.length === 0) {
    return (
      <DashEmpty
        icon={Presentation}
        title="هیچ ورکشاپی وجود ندارد"
        text="در ورکشاپ‌های کدکیپ شرکت کنید تا اینجا نمایش داده شوند."
        action={
          <button type="button" className="dk-btn dk-btn--primary dk-btn--sm" onClick={() => onGoHome?.('workshops')}>
            مشاهده ورکشاپ‌ها
            <ArrowUpLeft size={15} aria-hidden="true" />
          </button>
        }
      />
    )
  }

  return (
    <div className="dk-grid">
      {seminars.map((seminar) => {
        const info = getWorkshopInfo(seminar.seminarId) || {
          title: 'ورکشاپ کدکیپ',
          image: '',
        }
        const needsPayment = Number(seminar.step) === 1
        return (
          <article className="dk-card" key={seminar.seminarId}>
            <div className="dk-card__media">
              <span className="dk-card__media-fallback" aria-hidden="true">
                <Presentation size={36} />
              </span>
              {info.image && (
                <img
                  src={info.image}
                  alt={info.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />
              )}
              <span className="dk-card__chip">حضوری</span>
            </div>
            <div className="dk-card__body">
              <h3>{info.title}</h3>
              <button
                type="button"
                className={`dk-btn dk-btn--block ${needsPayment ? 'dk-btn--primary' : 'dk-btn--dark'}`}
                onClick={() => onGoHome?.('workshops')}
              >
                {needsPayment ? (
                  <>
                    <CreditCard size={16} aria-hidden="true" />
                    پرداخت
                  </>
                ) : (
                  'مشاهده ورکشاپ'
                )}
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
