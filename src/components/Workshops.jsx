import { ArrowLeft, CheckCircle2, Clock3, Sparkles } from 'lucide-react'
import { workshops } from '../data/content'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

export default function Workshops() {
  return (
    <section className="section workshops" id="workshops">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="ورکشاپ‌ها و سمینارها"
            title={
              <>
                تجربه‌های کوتاه، <span className="text-accent">اثر</span> بزرگ
              </>
            }
            description="در رویدادهای فشرده و کاربردی کدکیپ شرکت کن، با متخصص‌ها تعامل داشته باش و مهارت‌های تازه‌ای را در چند ساعت به دست آور."
          />
        </Reveal>

        <div className="workshops-list">
          {workshops.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 80}
              className={`workshop-card ${index % 2 === 1 ? 'workshop-card--reverse' : ''}`}
              style={{ '--event-accent': item.accent }}
            >
              <div className="workshop-card__media">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
                <span className="workshop-card__kind">{item.kind}</span>
                <span className="workshop-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="workshop-card__body">
                <div className="workshop-card__tags">
                  <span>
                    <Sparkles size={15} aria-hidden="true" />
                    {item.level}
                  </span>
                  <span>
                    <Clock3 size={15} aria-hidden="true" />
                    {item.time}
                  </span>
                  <span
                    className={`workshop-card__status workshop-card__status--${item.statusTone}`}
                  >
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {item.status}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="workshop-card__foot">
                  <a href={item.cta.href} className="btn btn--primary btn--sm">
                    {item.cta.label}
                    <ArrowLeft size={16} aria-hidden="true" />
                  </a>
                  <span className="workshop-card__note">{item.note}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
