import { GraduationCap } from 'lucide-react'
import { stats } from '../data/content'
import CountUp from './ui/CountUp'
import Reveal from './ui/Reveal'

export default function Stats() {
  return (
    <section className="stats" aria-label="آمار کدکیپ">
      <div className="container">
        <Reveal className="stats__bar">
          <div className="stats__badge" aria-hidden="true">
            <GraduationCap size={22} />
          </div>
          <div className="stats__items">
            {stats.map((item) => (
              <div className="stat" key={item.label}>
                <div className="stat__value">
                  <CountUp value={item.value} suffix={item.suffix} />
                </div>
                <div className="stat__label">{item.label}</div>
                <div className="stat__note">{item.note}</div>
              </div>
            ))}
          </div>
          <span className="stats__glow" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}
