import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'

export function DashLoading({ label = 'در حال بارگذاری...' }) {
  return (
    <div className="dk-state dk-state--loading" role="status" aria-live="polite">
      <LoaderCircle size={24} className="dk-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function DashEmpty({ icon: Icon, title, text, action }) {
  return (
    <div className="dk-state dk-state--empty">
      {Icon && (
        <span className="dk-state__icon" aria-hidden="true">
          <Icon size={28} />
        </span>
      )}
      <strong>{title}</strong>
      {text && <p>{text}</p>}
      {action && <div className="dk-state__action">{action}</div>}
    </div>
  )
}

export function DashAlert({ tone = 'error', children }) {
  if (!children) return null
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle
  return (
    <div className={`dk-alert dk-alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon size={17} aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

export const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))

export const normalizeAssetUrl = (value) => {
  if (!value) return ''
  if (/^https?:\/\//i.test(value) || value.startsWith('data:')) return value
  return `https://codekeep.ir${value.startsWith('/') ? '' : '/'}${value}`
}
