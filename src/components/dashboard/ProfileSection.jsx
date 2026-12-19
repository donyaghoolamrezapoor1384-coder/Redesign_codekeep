import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle2, LoaderCircle, Save, Smartphone, X } from 'lucide-react'
import { DashAlert, DashLoading, toEnglishDigits } from './DashboardShared'
import { apiGet, apiPost } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import {
  JALALI_MONTHS,
  isoToJalali,
  jalaliMonthLength,
  jalaliToIso,
  todayJalali,
} from '../../lib/jalali'

const GENDERS = [
  { value: 'male', label: 'مرد' },
  { value: 'female', label: 'زن' },
]

function PhoneChangeModal({ open, onClose, currentPhone, onChanged }) {
  const [step, setStep] = useState('request')
  const [newPhone, setNewPhone] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const inputRef = useRef(null)
  const loadingRef = useRef(false)
  const onCloseRef = useRef(onClose)
  loadingRef.current = loading
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    setStep('request')
    setNewPhone('')
    setCode('')
    setLoading(false)
    setError('')
    setNotice('')
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !loadingRef.current) {
        event.preventDefault()
        onCloseRef.current?.()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    return () => window.clearTimeout(timer)
  }, [open, step])

  if (!open) return null

  const handleRequest = async () => {
    if (loading) return
    if (!/^09\d{9}$/.test(newPhone)) {
      setError('شماره موبایل باید با 09 شروع شده و ۱۱ رقم باشد')
      return
    }
    setLoading(true)
    setError('')
    try {
      await apiPost('/AuthNew/RequestPhoneChange', { newPhoneNumber: newPhone })
      setCode('')
      setStep('otp')
      setNotice('کد تایید به شماره جدید ارسال شد')
    } catch (err) {
      setError(err?.message || 'خطا در ارسال کد تایید. دوباره تلاش کنید')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async () => {
    if (loading) return
    if (!/^\d{5}$/.test(code)) {
      setError('لطفا کد تایید ۵ رقمی را کامل وارد کنید')
      return
    }
    setLoading(true)
    setError('')
    try {
      await apiPost('/AuthNew/VerifyPhoneChange', { newPhoneNumber: newPhone, code })
      onChanged?.(newPhone)
      onClose?.()
    } catch (err) {
      setError(err?.message || 'خطا در تایید کد. دوباره تلاش کنید')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div
      className="dk-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onClose?.()
      }}
    >
      <div className="dk-modal" role="dialog" aria-modal="true" aria-labelledby="dk-phone-modal-title">
        <button
          type="button"
          className="dk-modal__close"
          onClick={() => !loading && onClose?.()}
          aria-label="بستن تغییر شماره موبایل"
        >
          <X size={19} aria-hidden="true" />
        </button>

        <span className="dk-modal__icon" aria-hidden="true">
          <Smartphone size={24} />
        </span>
        <h2 id="dk-phone-modal-title">تغییر شماره موبایل</h2>
        <p className="dk-modal__sub">
          {step === 'request'
            ? `شماره فعلی: ${currentPhone || '—'}`
            : `کد تایید به شماره ${newPhone} ارسال شد`}
        </p>

        {step === 'request' ? (
          <form
            className="dk-modal__form"
            onSubmit={(event) => {
              event.preventDefault()
              handleRequest()
            }}
            noValidate
          >
            <label className="dk-field" htmlFor="dk-new-phone">
              <span>
                شماره موبایل جدید <em>*</em>
              </span>
              <input
                ref={inputRef}
                id="dk-new-phone"
                type="tel"
                inputMode="numeric"
                dir="ltr"
                placeholder="09xxxxxxxxx"
                maxLength={11}
                value={newPhone}
                onChange={(event) => {
                  setNewPhone(toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 11))
                  setError('')
                }}
                disabled={loading}
              />
            </label>
            <p className="dk-modal__hint">* کد تایید به شماره جدید ارسال می‌شود</p>

            <DashAlert>{error}</DashAlert>

            <div className="dk-modal__actions">
              <button type="submit" className="dk-btn dk-btn--primary" disabled={loading || !newPhone}>
                {loading ? (
                  <>
                    <LoaderCircle size={16} className="dk-spin" aria-hidden="true" />
                    در حال ارسال...
                  </>
                ) : (
                  'ارسال کد تایید'
                )}
              </button>
              <button type="button" className="dk-btn dk-btn--ghost" onClick={() => onClose?.()} disabled={loading}>
                انصراف
              </button>
            </div>
          </form>
        ) : (
          <form
            className="dk-modal__form"
            onSubmit={(event) => {
              event.preventDefault()
              handleVerify()
            }}
            noValidate
          >
            {notice && !error && (
              <p className="dk-modal__notice" role="status">
                <CheckCircle2 size={15} aria-hidden="true" />
                {notice}
              </p>
            )}
            <label className="dk-field" htmlFor="dk-phone-code">
              <span>
                کد تایید <em>*</em>
              </span>
              <input
                ref={inputRef}
                id="dk-phone-code"
                className="dk-otp-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                dir="ltr"
                maxLength={5}
                placeholder="-----"
                value={code}
                onChange={(event) => {
                  setCode(toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 5))
                  setError('')
                }}
                disabled={loading}
              />
            </label>

            <DashAlert>{error}</DashAlert>

            <div className="dk-modal__actions">
              <button type="submit" className="dk-btn dk-btn--primary" disabled={loading || code.length !== 5}>
                {loading ? (
                  <>
                    <LoaderCircle size={16} className="dk-spin" aria-hidden="true" />
                    در حال بررسی...
                  </>
                ) : (
                  'تایید و تغییر شماره'
                )}
              </button>
              <button type="button" className="dk-btn dk-btn--ghost" onClick={handleRequest} disabled={loading}>
                ارسال مجدد کد
              </button>
            </div>
            <button type="button" className="dk-modal__back" onClick={() => setStep('request')} disabled={loading}>
              ویرایش شماره جدید
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}

export default function ProfileSection() {
  const { user, refreshUser } = useAuth()
  const currentJalaliYear = useMemo(() => todayJalali().jy, [])
  const years = useMemo(() => {
    const list = []
    for (let year = currentJalaliYear; year >= currentJalaliYear - 75; year -= 1) list.push(year)
    return list
  }, [currentJalaliYear])

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [phone, setPhone] = useState(user?.userInfo?.phoneNumber || '')
  const [form, setForm] = useState({ fullName: '', fullNameEnglish: '', gender: '' })
  const [birth, setBirth] = useState({ day: '', month: '', year: '' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [alert, setAlert] = useState({ tone: '', message: '' })
  const [phoneModalOpen, setPhoneModalOpen] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError('')
    apiGet('/AuthNew/GetProfile')
      .then((data) => {
        if (!active) return
        setPhone(data?.phoneNumber || user?.userInfo?.phoneNumber || '')
        setForm({
          fullName: data?.fullName || '',
          fullNameEnglish: data?.fullNameEnglish ?? data?.fullnameEnglish ?? '',
          gender: data?.gender || '',
        })
        const jalali = isoToJalali(data?.birthDate)
        setBirth(
          jalali
            ? { day: String(jalali.jd), month: String(jalali.jm), year: String(jalali.jy) }
            : { day: '', month: '', year: '' },
        )
      })
      .catch((err) => {
        if (active) setLoadError(err?.message || 'خطا در دریافت اطلاعات کاربری')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [tick, user?.userInfo?.phoneNumber])

  const dayCount = useMemo(() => {
    const month = Number(birth.month) || 1
    const year = Number(birth.year) || currentJalaliYear
    if (!birth.month) return 31
    return jalaliMonthLength(year, month)
  }, [birth.month, birth.year, currentJalaliYear])

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
    setAlert({ tone: '', message: '' })
  }

  const updateBirth = (key, value) => {
    setBirth((prev) => {
      const next = { ...prev, [key]: value }
      if (next.month) {
        const year = Number(next.year) || currentJalaliYear
        const max = jalaliMonthLength(year, Number(next.month))
        if (Number(next.day) > max) next.day = ''
      }
      return next
    })
    setErrors((prev) => ({ ...prev, birthDate: '' }))
    setAlert({ tone: '', message: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (saving) return
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'نام و نام خانوادگی الزامی است'
    if (!form.gender) nextErrors.gender = 'انتخاب جنسیت الزامی است'
    if (!birth.day || !birth.month || !birth.year) nextErrors.birthDate = 'تاریخ تولد الزامی است'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setAlert({ tone: '', message: '' })
      return
    }

    setSaving(true)
    setAlert({ tone: '', message: '' })
    try {
      await apiPost('/AuthNew/UpdateProfile', {
        fullName: form.fullName.trim(),
        fullNameEnglish: form.fullNameEnglish.trim(),
        gender: form.gender,
        birthDate: jalaliToIso(birth.year, birth.month, birth.day),
      })
      setAlert({ tone: 'success', message: 'اطلاعات کاربری با موفقیت ذخیره شد' })
    } catch (err) {
      setAlert({ tone: 'error', message: err?.message || 'خطا در ذخیره اطلاعات. دوباره تلاش کنید' })
    } finally {
      setSaving(false)
    }
  }

  if (loading && !loadError) return <DashLoading />

  if (loadError) {
    return (
      <DashAlert>
        {loadError}
        <button type="button" className="dk-inline-action" onClick={() => setTick((value) => value + 1)}>
          تلاش دوباره
        </button>
      </DashAlert>
    )
  }

  return (
    <div className="dk-profile">
      <DashAlert tone={alert.tone}>{alert.message}</DashAlert>

      <form className="dk-form" onSubmit={handleSubmit} noValidate>
        <div className="dk-form__grid">
          <label className="dk-field" htmlFor="dk-fullname">
            <span>
              نام و نام خانوادگی <em>*</em>
            </span>
            <input
              id="dk-fullname"
              type="text"
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              placeholder="نام و نام خانوادگی"
              autoComplete="name"
              aria-invalid={errors.fullName ? 'true' : undefined}
            />
            {errors.fullName && <small className="dk-field__error">{errors.fullName}</small>}
          </label>

          <label className="dk-field" htmlFor="dk-fullname-en">
            <span>نام و نام خانوادگی (انگلیسی)</span>
            <input
              id="dk-fullname-en"
              type="text"
              dir="ltr"
              value={form.fullNameEnglish}
              onChange={(event) => updateField('fullNameEnglish', event.target.value)}
              placeholder="Full name in English"
              autoComplete="off"
            />
          </label>

          <label className="dk-field" htmlFor="dk-gender">
            <span>
              جنسیت <em>*</em>
            </span>
            <select
              id="dk-gender"
              value={form.gender}
              onChange={(event) => updateField('gender', event.target.value)}
              aria-invalid={errors.gender ? 'true' : undefined}
            >
              <option value="">انتخاب کنید...</option>
              {GENDERS.map((gender) => (
                <option key={gender.value} value={gender.value}>
                  {gender.label}
                </option>
              ))}
            </select>
            {errors.gender && <small className="dk-field__error">{errors.gender}</small>}
          </label>

          <div className="dk-field">
            <span>
              تاریخ تولد <em>*</em>
            </span>
            <div className="dk-date-selects">
              <select
                aria-label="روز تولد"
                value={birth.day}
                onChange={(event) => updateBirth('day', event.target.value)}
              >
                <option value="">روز</option>
                {Array.from({ length: dayCount }, (_, index) => index + 1).map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <select
                aria-label="ماه تولد"
                value={birth.month}
                onChange={(event) => updateBirth('month', event.target.value)}
              >
                <option value="">ماه</option>
                {JALALI_MONTHS.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
              <select
                aria-label="سال تولد"
                value={birth.year}
                onChange={(event) => updateBirth('year', event.target.value)}
              >
                <option value="">سال</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            {errors.birthDate ? (
              <small className="dk-field__error">{errors.birthDate}</small>
            ) : (
              <small className="dk-field__hint">تاریخ تولد خود را انتخاب کنید</small>
            )}
          </div>
        </div>

        <div className="dk-phone-card">
          <div>
            <span className="dk-phone-card__label">شماره موبایل</span>
            <strong dir="ltr">{phone || '—'}</strong>
          </div>
          <button type="button" className="dk-btn dk-btn--ghost dk-btn--sm" onClick={() => setPhoneModalOpen(true)}>
            <Smartphone size={16} aria-hidden="true" />
            تغییر شماره موبایل
          </button>
        </div>

        <button type="submit" className="dk-btn dk-btn--dark dk-profile__save" disabled={saving}>
          {saving ? (
            <>
              <LoaderCircle size={17} className="dk-spin" aria-hidden="true" />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Save size={17} aria-hidden="true" />
              ذخیره تغییرات
            </>
          )}
        </button>
      </form>

      <PhoneChangeModal
        open={phoneModalOpen}
        onClose={() => setPhoneModalOpen(false)}
        currentPhone={phone}
        onChanged={(nextPhone) => {
          setPhone(nextPhone)
          setAlert({ tone: 'success', message: 'شماره موبایل با موفقیت تغییر کرد' })
          refreshUser?.()
        }}
      />
    </div>
  )
}
