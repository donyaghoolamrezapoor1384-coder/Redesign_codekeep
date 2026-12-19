import { useEffect, useRef, useState } from 'react'

const formatFa = (num) => Math.round(num).toLocaleString('fa-IR')

export default function CountUp({ value, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(value)
      return undefined
    }

    let rafId = 0
    let observer

    const run = () => {
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(value * eased)
        if (progress < 1) rafId = requestAnimationFrame(tick)
      }
      rafId = requestAnimationFrame(tick)
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            run()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.4 },
    )

    observer.observe(node)

    return () => {
      observer?.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [value, duration])

  return (
    <span ref={ref} className="count-up">
      {formatFa(display)}
      {suffix && <span className="count-up__suffix">{suffix}</span>}
    </span>
  )
}
