import { useState } from 'react'
import { ArrowUpLeft, ClipboardList, Archive, CreditCard, LoaderCircle } from 'lucide-react'
import { DashAlert, DashEmpty, DashLoading } from './DashboardShared'
import { apiGet, apiPost } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useSectionData } from './useSectionData'
import {
  COURSE_LEVEL,
  getCourseInfo,
  isFinishedStep,
  isInstallmentStep,
  isOngoingStep,
} from '../../data/dashboard'

export default function CoursesSection({ mode = 'active', onGoHome }) {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.userInfo?.id
  const [payingId, setPayingId] = useState(null)
  const [payError, setPayError] = useState({ id: null, message: '' })

  const { data, loading, error, reload } = useSectionData(
    () => apiGet(`/Courses/user-courses/${userId}`),
    [userId],
    Boolean(userId),
  )

  const handlePay = async (course) => {
    if (payingId !== null) return
    setPayingId(course.courseId)
    setPayError({ id: null, message: '' })
    try {
      const result = await apiPost('/Courses/RequestCoursePayment', {
        userId,
        courseId: course.courseId,
        paymentType: 1,
      })
      if (result?.paymentUrl) {
        window.location.href = result.paymentUrl
      } else {
        throw new Error('لینک پرداخت دریافت نشد. لطفا دوباره تلاش کنید')
      }
    } catch (err) {
      setPayError({
        id: course.courseId,
        message: err?.message || 'خطا در ایجاد درخواست پرداخت. لطفا دوباره تلاش کنید',
      })
    } finally {
      setPayingId(null)
    }
  }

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

  const rawCourses = data?.courses || (Array.isArray(data) ? data : [])
  const filter = mode === 'finished' ? isFinishedStep : isOngoingStep
  const courses = rawCourses.filter((course) => filter(course.step))

  if (courses.length === 0) {
    return mode === 'finished' ? (
      <DashEmpty
        icon={Archive}
        title="هنوز دوره‌ای را به پایان نرسانده‌اید"
        text="دوره‌هایی که با موفقیت تمام کنید در این بخش نگهداری می‌شوند."
      />
    ) : (
      <DashEmpty
        icon={ClipboardList}
        title="در حال حاضر در دوره فعالی ثبت‌نام نکرده‌اید"
        text="از بخش بوت‌کمپ‌های صفحه اصلی می‌توانید دوره مناسب خودتان را انتخاب کنید."
        action={
          <button type="button" className="dk-btn dk-btn--primary dk-btn--sm" onClick={() => onGoHome?.('bootcamps')}>
            مشاهده بوت‌کمپ‌ها
            <ArrowUpLeft size={15} aria-hidden="true" />
          </button>
        }
      />
    )
  }

  return (
    <div className="dk-grid">
      {courses.map((course) => {
        const info = getCourseInfo(course.courseId)
        const title = info.title
        const installment = mode === 'active' && isInstallmentStep(course.step)
        const isPaying = payingId === course.courseId
        return (
          <article className="dk-card" key={`${course.courseId}-${course.step}`}>
            <div className={`dk-card__media ${mode === 'finished' ? 'is-finished' : ''}`}>
              <span className="dk-card__media-fallback" aria-hidden="true">
                <ClipboardList size={36} />
              </span>
              <img
                src={info.image}
                alt={title}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span className="dk-card__chip">حضوری</span>
            </div>
            <div className="dk-card__body">
              <h3>{title}</h3>
              {installment ? (
                <>
                  <button
                    type="button"
                    className="dk-btn dk-btn--primary dk-btn--block"
                    onClick={() => handlePay(course)}
                    disabled={payingId !== null}
                  >
                    {isPaying ? (
                      <>
                        <LoaderCircle size={16} className="dk-spin" aria-hidden="true" />
                        در حال انتقال به درگاه...
                      </>
                    ) : (
                      <>
                        <CreditCard size={16} aria-hidden="true" />
                        پرداخت قسط دوم
                      </>
                    )}
                  </button>
                  {payError.id === course.courseId && (
                    <p className="dk-card__error" role="alert">
                      {payError.message}
                    </p>
                  )}
                </>
              ) : (
                <div className="dk-card__actions">
                  <span className="dk-level">{COURSE_LEVEL}</span>
                  <button
                    type="button"
                    className="dk-btn dk-btn--dark dk-btn--block"
                    onClick={() => onGoHome?.('bootcamps')}
                  >
                    جزییات دوره
                  </button>
                </div>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
