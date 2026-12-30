import { useEffect, useRef, useState } from 'react'

// Downloads a clip shortly before it scrolls into view, starts it once it can be seen (so nobody
// misses the opening), and pauses it when it leaves. MP4 comes first: those files are H.264, which decodes in hardware. The WebMs are VP8,
// which usually runs on the CPU, and are 2-5x larger.
export default function BgVideo({ video, className = '' }) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = ref.current
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1).isIntersecting) return
        el.preload = 'auto'
        near.disconnect()
      },
      { rootMargin: '600px 0px' },
    )
    const visible = new IntersectionObserver(
      (entries) => {
        const { intersectionRatio } = entries.at(-1)
        if (intersectionRatio >= 0.25) el.play().catch(() => {})
        else if (intersectionRatio === 0) el.pause()
      },
      { threshold: [0, 0.25] },
    )
    near.observe(el)
    visible.observe(el)
    return () => {
      near.disconnect()
      visible.disconnect()
    }
  }, [])

  return (
    <div className={`bg-video isolate ${className}`}>
      <video
        ref={ref}
        loop
        muted
        playsInline
        preload="none"
        onLoadedData={() => setReady(true)}
        className={`transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`}
      >
        <source src={video.mp4} type="video/mp4" />
        <source src={video.webm} type="video/webm" />
      </video>
    </div>
  )
}
