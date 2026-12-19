import { useState } from 'react'
import {
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from 'lucide-react'
import { faqs, testimonials } from '../data/content'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

export default function FaqTestimonials() {
  const [openIndex, setOpenIndex] = useState(0)
  const [active, setActive] = useState(0)

  const current = testimonials[active]
  const total = testimonials.length

  const goPrev = () => setActive((prev) => (prev - 1 + total) % total)
  const goNext = () => setActive((prev) => (prev + 1) % total)

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="سوالات پرتکرار و تجربه دانشجویان"
            title={
              <>
                هر سوالی داری، <span className="text-accent">شفاف</span> جوابش را بگیر
              </>
            }
            description="پاسخ رایج‌ترین سوال‌ها را اینجا آورده‌ایم و تجربه واقعی دانشجویان کدکیپ را از زبان خودشان بخوان."
          />
        </Reveal>

        <div className="faq-layout">
          <Reveal className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <h3 className="faq-item__heading">
                    <button
                      type="button"
                      className="faq-item__button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span className="faq-item__q">{faq.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    className="faq-item__panel"
                  >
                    <div className="faq-item__panel-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>

          <Reveal className="testimonial-wrap" delay={120}>
            <article className="testimonial-card" aria-live="polite">
              <Quote className="testimonial-card__quote-icon" size={44} aria-hidden="true" />

              <div className="testimonial-card__top">
                <div className="testimonial-card__stars" aria-label={`امتیاز ${current.rating} از ۵`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={17}
                      fill={i < current.rating ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="testimonial-card__verified">
                  <BadgeCheck size={16} aria-hidden="true" />
                  دانشجوی تاییدشده
                </span>
              </div>

              <div className="testimonial-card__content" key={current.id}>
                <p className="testimonial-card__text">«{current.text}»</p>

                <div className="testimonial-card__highlight">{current.highlight}</div>

                <div className="testimonial-card__person">
                  <img src={current.avatar} alt={`تصویر ${current.name}`} width="64" height="64" />
                  <div>
                    <strong>{current.name}</strong>
                    <span>{current.role}</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card__controls">
                <div className="testimonial-card__dots" role="tablist" aria-label="انتخاب نظر دانشجو">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={index === active}
                      aria-label={`نظر ${item.name}`}
                      className={`testimonial-dot ${index === active ? 'is-active' : ''}`}
                      onClick={() => setActive(index)}
                    />
                  ))}
                </div>
                <div className="testimonial-card__arrows">
                  <button type="button" onClick={goNext} aria-label="نظر بعدی">
                    <ChevronLeft size={20} />
                  </button>
                  <button type="button" onClick={goPrev} aria-label="نظر قبلی">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
