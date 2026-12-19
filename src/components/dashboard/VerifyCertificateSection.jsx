import { useState } from 'react'
import { AlertCircle, BadgeCheck, CheckCircle2, LoaderCircle, ScanSearch } from 'lucide-react'
import { apiGet } from '../../lib/api'

export default function VerifyCertificateSection() {
  const [certId, setCertId] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event?.preventDefault()
    const value = certId.trim()
    if (!value || loading) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await apiGet('/Certificates/VerifyCertificate', { certId: value })
      if (data) setResult(data)
      else setError('این مدرک معتبر نیست')
    } catch (err) {
      setError(err?.message || 'خطا در ارتباط با سرور')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dk-verify">
      <p className="dk-verify__lead">
        برای اطمینان از صحت مدرک صادر شده به نام مجموعه <span className="dk-highlight">codekeep</span>، کد درج‌شده
        در مدرک (تحت عنوان شناسه مدرک) رو اینجا وارد کن تا صحت‌سنجی انجام بگیره.
      </p>

      <form className="dk-verify__form" onSubmit={handleSubmit} noValidate>
        <label className="dk-field dk-verify__field" htmlFor="dk-cert-id">
          <span className="dk-sr-only">شناسه مدرک</span>
          <ScanSearch size={18} aria-hidden="true" className="dk-verify__icon" />
          <input
            id="dk-cert-id"
            type="text"
            value={certId}
            onChange={(event) => {
              setCertId(event.target.value)
              setError('')
              setResult(null)
            }}
            placeholder="شناسه مدرک"
            autoComplete="off"
            dir="ltr"
          />
        </label>
        <button type="submit" className="dk-btn dk-btn--dark dk-verify__submit" disabled={loading || !certId.trim()}>
          {loading ? (
            <>
              <LoaderCircle size={16} className="dk-spin" aria-hidden="true" />
              در حال بررسی...
            </>
          ) : (
            'بررسی'
          )}
        </button>
      </form>

      {error && (
        <div className="dk-verify__result dk-verify__result--error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="dk-verify__result dk-verify__result--success" role="status">
          <span className="dk-verify__result-icon" aria-hidden="true">
            <CheckCircle2 size={26} />
          </span>
          <div>
            <p className="dk-verify__result-text">
              این مدرک برای <strong>{result.courseTitle || 'دوره کدکیپ'}</strong> معتبر است و به نام{' '}
              <strong>{result.fullName || 'دانشجوی کدکیپ'}</strong> صادر شده است.
            </p>
            {result.certificateID && (
              <p className="dk-verify__cert-id">
                شناسه مدرک: <span dir="ltr">{result.certificateID}</span>
              </p>
            )}
          </div>
          <BadgeCheck size={22} aria-hidden="true" className="dk-verify__badge" />
        </div>
      )}
    </div>
  )
}
