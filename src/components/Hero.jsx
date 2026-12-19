import { ArrowLeft, PlayCircle, ShieldCheck, Sparkles, Star } from 'lucide-react'
import LaptopArt from './ui/LaptopArt'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--orange" />
        <span className="hero__orb hero__orb--purple" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <Sparkles size={15} aria-hidden="true" />
            پلتفرم تخصصی آموزش برنامه‌نویسی
          </span>

          <h1 className="hero__title">
            مسیرت به دنیای
            <span className="text-accent"> برنامه‌نویسی </span>
            از اینجا شروع می‌شود
          </h1>

          <p className="hero__desc">
            در کدکیپ با بوت‌کمپ‌های پروژه‌محور، منتورینگ تخصصی و پشتیبانی واقعی، مهارت‌هایی را یاد می‌گیری
            که برای ساختن آینده‌ی شغلی‌ات به آن‌ها نیاز داری.
          </p>

          <div className="hero__ctas">
            <a href="#bootcamps" className="btn btn--primary btn--lg">
              مشاهده بوت‌کمپ‌ها
              <ArrowLeft size={18} aria-hidden="true" />
            </a>
            <a href="#workshops" className="btn btn--ghost btn--lg">
              <PlayCircle size={19} aria-hidden="true" />
              ورکشاپ‌های رایگان
            </a>
          </div>

          <div className="hero__proof">
            <div className="hero__rating">
              <div className="hero__stars" aria-label="امتیاز ۴٫۹ از ۵">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <span>
                <strong>۴٫۹</strong> از ۵ · رضایت دانشجویان
              </span>
            </div>
            <span className="hero__proof-sep" aria-hidden="true" />
            <span className="hero__guarantee">
              <ShieldCheck size={17} aria-hidden="true" />
              ضمانت بازگشت وجه تا جلسه سوم
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <LaptopArt />
        </div>
      </div>
    </section>
  )
}
