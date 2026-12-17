import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const glow = useRef(null)

  useEffect(() => {
    const element = glow.current
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const hide = () => element.classList.remove('tracking')
    function follow(event) {
      if (event.pointerType !== 'mouse') return hide()
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      element.classList.add('tracking')
    }
    function stop() {
      hide()
      window.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
    function sync() {
      if (!enabled.matches) return stop()
      window.addEventListener('pointermove', follow, { passive: true })
      document.documentElement.addEventListener('pointerleave', hide)
      window.addEventListener('blur', hide)
    }
    sync()
    enabled.addEventListener('change', sync)
    return () => {
      enabled.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return <div ref={glow} className="cursor-glow" aria-hidden="true" />
}
