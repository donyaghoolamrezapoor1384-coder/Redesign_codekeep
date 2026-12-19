import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AlertCircle, CheckCircle2, LoaderCircle, RotateCcw, X } from 'lucide-react'
import LogoMark from './ui/LogoMark'

const API_BASE = 'https://api.codekeep.ir/api'
const OTP_LENGTH = 5
const RESEND_SECONDS = 120

const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))

const formatTimer = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

const emptyOtp = () => Array.from({ length: OTP_LENGTH }, () => '')

async function postAuth(path, body) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new Error('ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کن')
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new Error(payload?.message || 'خطایی رخ داده است')
  }

  return payload
}

export default function AuthModal({ open, onClose, onOpenRules, onSuccess }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const phoneRef = useRef(null)
  const otpRefs = useRef([])
  const requestIdRef = useRef(0)

  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [otp, setOtp] = useState(emptyOtp)
  const [otpError, setOtpError] = useState('')
  const [resendLeft, setResendLeft] = useState(0)
  const [resendLoading, setResendLoading] = useState(false)
  const [done, setDone] = useState(false)

  const phoneReady = /^09\d{9}$/.test(phone)
  const otpComplete = otp.every((digit) => digit !== '')

  // Reset every time the dialog opens.
  useEffect(() => {
    if (!open) return
    requestIdRef.current += 1
    setStep('phone')
    setPhone('')
    setError('')
    setLoading(false)
    setOtp(emptyOtp())
    setOtpError('')
    setResendLeft(0)
    setResendLoading(false)
    setDone(false)
  }, [open])

  // Scroll lock, Escape, focus trap and focus restore.
  useEffect(() => {
    if (!open) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const nodes = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      requestIdRef.current += 1
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus?.()
    }
  }, [open, onClose])

  // Move focus to the active field whenever the step changes.
  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => {
      if (step === 'phone') {
        phoneRef.current?.focus()
      } else if (step === 'otp') {
        otpRefs.current[0]?.focus()
      } else {
        closeRef.current?.focus()
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [open, step])

  // Resend countdown.
  const isCounting = resendLeft > 0
  useEffect(() => {
    if (!open || step !== 'otp' || !isCounting) return undefined
    const id = window.setInterval(() => {
      setResendLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [open, step, isCounting])

  // Close automatically after a successful login.
  useEffect(() => {
    if (!open || !done) return undefined
    const timer = window.setTimeout(onClose, 1600)
    return () => window.clearTimeout(timer)
  }, [open, done, onClose])

  if (!open) return null

  const handlePhoneChange = (event) => {
    setPhone(toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 11))
    setError('')
  }

  const handleSendOtp = async (event) => {
    event?.preventDefault()
    if (loading) return

    if (!phone) {
      setError('لطفا شماره موبایل خود را وارد کنید')
      return
    }
    if (!phone.startsWith('09')) {
      setError('شماره موبایل باید با 09 شروع شود')
      return
    }
    if (phone.length !== 11) {
      setError('شماره موبایل باید 11 رقم باشد')
      return
    }

    const requestId = ++requestIdRef.current
    setLoading(true)
    setError('')

    try {
      const payload = await postAuth('/Auth/SendOtp', { phoneNumber: phone })
      if (requestId !== requestIdRef.current) return

      if (payload?.statusCode === 200) {
        setOtp(emptyOtp())
        setOtpError('')
        setResendLeft(RESEND_SECONDS)
        setStep('otp')
      } else {
        setError(payload?.message || 'خطایی رخ داده است')
      }
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setError(err.message || 'خطا در ارسال کد تایید. لطفا دوباره تلاش کنید')
      }
    } finally {
      if (requestId === requestIdRef.current) setLoading(false)
    }
  }

  const setOtpDigit = (index, value) => {
    setOtp((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  const handleOtpChange = (index, rawValue) => {
    const digits = toEnglishDigits(rawValue).replace(/\D/g, '').slice(0, OTP_LENGTH - index)
    if (!digits) {
      setOtpDigit(index, '')
      return
    }

    setOtp((prev) => {
      const next = [...prev]
      digits.split('').forEach((digit, offset) => {
        if (index + offset < OTP_LENGTH) next[index + offset] = digit
      })
      return next
    })
    setOtpError('')

    const focusIndex = Math.min(index + digits.length, OTP_LENGTH - 1)
    otpRefs.current[focusIndex]?.focus()
  }

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      event.preventDefault()
      setOtpDigit(index - 1, '')
      otpRefs.current[index - 1]?.focus()
      return
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      otpRefs.current[index - 1]?.focus()
      return
    }
    if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      event.preventDefault()
      otpRefs.current[index + 1]?.focus()
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      handleVerifyOtp()
    }
  }

  const handleOtpPaste = (event) => {
    const pasted = toEnglishDigits(event.clipboardData.getData('text'))
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH)
    if (!pasted) return

    event.preventDefault()
    const next = emptyOtp()
    pasted.split('').forEach((digit, index) => {
      next[index] = digit
    })
    setOtp(next)
    setOtpError('')
    otpRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
  }

  const handleVerifyOtp = async (event) => {
    event?.preventDefault()
    if (loading) return

    const code = otp.join('')
    if (code.length !== OTP_LENGTH) {
      setOtpError('لطفا کد 5 رقمی را کامل وارد کنید')
      return
    }

    const requestId = ++requestIdRef.current
    setLoading(true)
    setOtpError('')

    try {
      const payload = await postAuth('/Auth/VerifyOtp', { phoneNumber: phone, code })
      if (requestId !== requestIdRef.current) return

      if (payload?.statusCode === 200) {
        const token = payload.data?.token
        if (token) {
          document.cookie = `token=${encodeURIComponent(token)}; max-age=${60 * 60 * 24 * 30}; path=/; SameSite=Lax`
          try {
            window.localStorage.setItem('codekeep_token', token)
          } catch {
            /* storage is optional */
          }
        }
        if (onSuccess) {
          onSuccess(token, phone)
        } else {
          setDone(true)
        }
      } else {
        setOtpError(payload?.message || 'کد وارد شده صحیح نیست')
      }
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setOtpError(err.message || 'خطا در تایید کد. لطفا دوباره تلاش کنید')
      }
    } finally {
      if (requestId === requestIdRef.current) setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendLeft > 0 || resendLoading || loading) return

    const requestId = ++requestIdRef.current
    setResendLoading(true)
    setOtpError('')

    try {
      const payload = await postAuth('/Auth/ResendOtp', { phoneNumber: phone })
      if (requestId !== requestIdRef.current) return

      if (payload?.statusCode === 200) {
        setOtp(emptyOtp())
        setResendLeft(RESEND_SECONDS)
        otpRefs.current[0]?.focus()
      } else {
        setOtpError(payload?.message || 'خطا در ارسال مجدد کد')
      }
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setOtpError(err.message || 'خطا در ارسال مجدد کد. لطفا دوباره تلاش کنید')
      }
    } finally {
      if (requestId === requestIdRef.current) setResendLoading(false)
    }
  }

  return createPortal(
    <div
      className="auth-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="auth-modal__close"
          onClick={onClose}
          aria-label="بستن فرم ورود و ثبت‌نام"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <LogoMark width={58} height={40} className="auth-modal__logo" />

        {step === 'phone' && (
          <>
            <h2 id="auth-modal-title" className="auth-modal__heading">
              برای ادامه فرایند ورود / ثبت نام شماره موبایلت رو وارد کن
            </h2>

            <form className="auth-card" onSubmit={handleSendOtp} noValidate>
              <label className="auth-field" htmlFor="auth-phone">
                <span className="auth-field__label">شماره موبایل :</span>
                <input
                  ref={phoneRef}
                  id="auth-phone"
                  name="phoneNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  dir="ltr"
                  maxLength={11}
                  placeholder="شماره موبایلت رو وارد کن"
                  value={phone}
                  onChange={handlePhoneChange}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'auth-phone-error' : undefined}
                  disabled={loading}
                />
              </label>

              {error && (
                <p id="auth-phone-error" className="auth-error" role="alert">
                  <AlertCircle size={15} aria-hidden="true" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading || !phoneReady}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="auth-spin" aria-hidden="true" />
                    در حال ارسال…
                  </>
                ) : (
                  'دریافت کد تایید'
                )}
              </button>
            </form>

            <p className="auth-modal__hint">
              با ورود یا ثبت‌نام،{' '}
              <a
                href="#rules"
                onClick={(event) => {
                  if (!onOpenRules) return
                  event.preventDefault()
                  onOpenRules()
                }}
              >
                قوانین و مقررات
              </a>{' '}
              کدکیپ را می‌پذیری.
            </p>
          </>
        )}

        {step === 'otp' && (
          <form className="auth-card auth-card--otp" onSubmit={handleVerifyOtp} noValidate>
            <h2 id="auth-modal-title" className="auth-otp__sent" role="status">
              کد یک بار مصرف به شماره <span dir="ltr">{phone}</span> ارسال شد
            </h2>

            <div className="auth-otp__field">
              <span className="auth-field__label auth-otp__label">کد تایید :</span>
              <div className="auth-otp" dir="ltr" onPaste={handleOtpPaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      otpRefs.current[index] = element
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    maxLength={1}
                    value={digit}
                    onChange={(event) => handleOtpChange(index, event.target.value)}
                    onKeyDown={(event) => handleOtpKeyDown(index, event)}
                    onFocus={(event) => event.target.select()}
                    disabled={loading}
                    aria-label={`رقم ${String(index + 1).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])} کد تایید`}
                  />
                ))}
              </div>
            </div>

            {otpError && (
              <p className="auth-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" />
                {otpError}
              </p>
            )}

            <button type="submit" className="auth-submit" disabled={loading || !otpComplete}>
              {loading ? (
                <>
                  <LoaderCircle size={18} className="auth-spin" aria-hidden="true" />
                  در حال بررسی…
                </>
              ) : (
                'تایید کد'
              )}
            </button>

            <div className="auth-resend">
              {resendLeft > 0 ? (
                <p>ارسال مجدد کد تا {formatTimer(resendLeft)}</p>
              ) : (
                <button
                  type="button"
                  className="auth-resend__btn"
                  onClick={handleResendOtp}
                  disabled={resendLoading || loading}
                >
                  {resendLoading ? (
                    <LoaderCircle size={15} className="auth-spin" aria-hidden="true" />
                  ) : (
                    <RotateCcw size={15} aria-hidden="true" />
                  )}
                  ارسال مجدد کد
                </button>
              )}
            </div>
          </form>
        )}

        {done && (
          <div className="auth-done" role="status">
            <span className="auth-done__icon" aria-hidden="true">
              <CheckCircle2 size={34} />
            </span>
            <h2 id="auth-modal-title">ورود با موفقیت انجام شد</h2>
            <p>در حال بازگشت به صفحه…</p>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
