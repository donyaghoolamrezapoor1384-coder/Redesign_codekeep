import { ArrowLeft, Instagram } from 'lucide-react'
import Reveal from './ui/Reveal'

export default function InstagramBanner() {
  return (
    <section className="instagram-section" aria-label="اینستاگرام کدکیپ">
      <div className="container">
        <Reveal className="instagram-banner">
          <span className="instagram-banner__glow" aria-hidden="true" />
          <span className="instagram-banner__ring" aria-hidden="true" />

          <div className="instagram-banner__icon">
            <Instagram size={34} aria-hidden="true" />
          </div>

          <div className="instagram-banner__copy">
            <span className="instagram-banner__handle" dir="ltr">
              @codekeep.ir
            </span>
            <h2>پشت صحنه‌ی کدکیپ را در اینستاگرام ما ببین</h2>
            <p>
              نکته‌های کدنویسی، معرفی دانشجوهای موفق، پشت صحنه کلاس‌ها و تخفیف‌های ویژه را از دست نده.
            </p>
          </div>

          <a
            href="https://instagram.com/codekeep.ir"
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn--primary btn--lg instagram-banner__cta"
          >
            <Instagram size={19} aria-hidden="true" />
            دنبال کردن در اینستاگرام
            <ArrowLeft size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
