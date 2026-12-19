import LogoMark from './LogoMark'

export default function Logo({ size = 'md' }) {
  return (
    <a href="#home" className={`brand brand--${size}`} aria-label="کدکیپ - صفحه اصلی">
      <span className="brand__mark" aria-hidden="true">
        <LogoMark />
      </span>
    </a>
  )
}
