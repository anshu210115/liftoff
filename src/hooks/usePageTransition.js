import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigationType } from 'react-router-dom'
import { glideToTop, jumpToTop } from './useSmoothScroll'

// Crossfades from one page to the next instead of cutting. Returns the location to render, which
// trails the real one by a moment: the browser needs a picture of the old page before the new one
// replaces it. Browsers without view transitions simply swap.
export function usePageTransition() {
  const location = useLocation()
  const action = useNavigationType()
  const [shown, setShown] = useState(location)

  // Back and forward swap straight away, so the browser can restore the scroll position itself.
  if (action === 'POP' && shown !== location) setShown(location)

  useLayoutEffect(() => {
    if (shown === location) return

    // A link to the page you are already on.
    if (shown.pathname === location.pathname) {
      setShown(location)
      glideToTop()
      return
    }

    const swap = () => {
      flushSync(() => setShown(location))
      jumpToTop()
    }
    // `ready` rejects when a second click skips the first transition. That is fine.
    if (document.startViewTransition) document.startViewTransition(swap).ready.catch(() => {})
    else queueMicrotask(swap) // React can't flush from inside an effect.
  }, [location])

  return shown
}
