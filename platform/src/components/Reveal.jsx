import { useEffect, useRef, useState } from 'react'

/* Hace que su contenido suba y aparezca al entrar en pantalla.
   Con "reducir movimiento" activado en el sistema, el contenido ya está visible y no se anima. */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(() => typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (seen) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect() }
    }, { threshold: 0.25 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [seen])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? 'none' : 'translateY(28px)',
        transition: `opacity 900ms ease ${delay}ms, transform 900ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
