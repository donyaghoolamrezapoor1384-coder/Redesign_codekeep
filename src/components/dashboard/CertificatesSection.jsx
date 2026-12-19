import { Award, Download, ExternalLink } from 'lucide-react'
import { DashAlert, DashEmpty, DashLoading, normalizeAssetUrl } from './DashboardShared'
import { apiGet } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useSectionData } from './useSectionData'

export default function CertificatesSection() {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.userInfo?.id
  const { data, loading, error, reload } = useSectionData(
    () => apiGet('/Certificates/GetUserCertificates', { userId }),
    [userId],
    Boolean(userId),
  )

  if (authLoading || loading) return <DashLoading />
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

  const certificates = Array.isArray(data) ? data : data?.certificates || data?.items || []

  if (certificates.length === 0) {
    return <DashEmpty icon={Award} title="مدارک اخذ شده ندارید" text="پس از اتمام دوره و ارزیابی نهایی، مدرک شما اینجا نمایش داده می‌شود." />
  }

  return (
    <div className="dk-grid dk-grid--certs">
      {certificates.map((certificate) => {
        const image = normalizeAssetUrl(certificate.imagePath)
        const pdf = normalizeAssetUrl(certificate.pdfPath)
        const certId = certificate.certificateID || certificate.certId || ''
        return (
          <article className="dk-cert-card" key={certId || certificate.userCourseId || certificate.courseTitle}>
            <div className="dk-cert-card__media">
              <span className="dk-cert-card__placeholder" aria-hidden="true">
                <Award size={44} />
              </span>
              {image && (
                <img
                  src={image}
                  alt={`مدرک ${certificate.courseTitle || ''}`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />
              )}
              {pdf && (
                <a
                  className="dk-cert-card__download"
                  href={pdf}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`دانلود مدرک ${certificate.courseTitle || ''}`}
                  title="دانلود مدرک"
                >
                  <Download size={20} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="dk-cert-card__body">
              <h3>{certificate.courseTitle || 'مدرک کدکیپ'}</h3>
              {certId && (
                <p className="dk-cert-card__id">
                  شناسه مدرک:
                  <span dir="ltr">{certId}</span>
                </p>
              )}
              {pdf && (
                <a className="dk-btn dk-btn--dark dk-btn--sm dk-btn--block" href={pdf} target="_blank" rel="noreferrer noopener">
                  <Download size={15} aria-hidden="true" />
                  دانلود مدرک
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
