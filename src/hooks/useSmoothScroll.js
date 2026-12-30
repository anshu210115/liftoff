import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis = null

// Eases mouse-wheel and trackpad scrolling. Touch and keyboard keep their native feel, and Lenis
// switches itself off for people whose system asks for reduced motion.
export function useSmoothScroll() {
  useEffect(() => {
    // Lenis measures the page as it starts. Waiting for the first paint keeps that from forcing the
    // whole first layout into React's initial render.
    let timer
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => {
        lenis = new Lenis({
          autoRaf: true,
          lerp: 0.12,
          // A long message in the contact form still scrolls inside its own box.
          prevent: (node) => node.tagName === 'TEXTAREA' && node.scrollHeight > node.clientHeight,
        })
      })
    })
    // Back/forward: let go of the page so the browser can restore the old scroll position.
    const release = () => lenis?.reset()
    window.addEventListener('popstate', release)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      window.removeEventListener('popstate', release)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

export function jumpToTop() {
  lenis?.reset()
  window.scrollTo(0, 0)
}

export function glideToTop() {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo(0, 0)
}
