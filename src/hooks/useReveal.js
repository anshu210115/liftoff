import { useEffect, useRef } from 'react'

// One observer watches every element that has an entrance. The first time an element scrolls into
// view it gets a `data-in` attribute, and index.css plays the entrance from there. No React state,
// so scrolling past a section never re-renders it.
let observer

const play = async (el) => {
  // A photo waits until it is decoded, so it fades in instead of popping in half-way through.
  // Cards that merely contain a photo don't: their text shouldn't wait on a slow connection.
  const photo = el.matches('img') ? el : el.matches('[data-reveal="zoom"], [data-reveal="tilt"]') && el.querySelector('img')
  if (photo) await photo.decode().catch(() => {})
  el.dataset.in = ''
}

const watch = (el) => {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        play(target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  observer.observe(el)
  return () => observer.unobserve(el)
}

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => watch(ref.current), [])
  return ref
}
