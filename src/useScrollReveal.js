import { useLayoutEffect } from 'react'

const targets = [
  '.stack span', '.split > div:first-child', '.timeline > li',
  '#projects h2', '.card', '#skills h2', '.skills > div',
  '.prose p', '#contact form', '.study .preview', '.study section',
].join(', ')

export default function useScrollReveal(pathname) {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const elements = document.querySelectorAll(targets)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -4% 0px' })

    elements.forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      elements.forEach(element => element.classList.remove('revealed'))
    }
  }, [pathname])
}
