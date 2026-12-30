import { useReveal } from '../../hooks/useReveal'

// Plays an entrance once, the first time the element scrolls into view.
// Variants (index.css, `[data-reveal]`): rise, zoom, flip, tilt, drop, fade.
export default function Reveal({ as: Component = 'div', variant = 'rise', delay = 0, style, ...rest }) {
  const ref = useReveal()
  return <Component ref={ref} data-reveal={variant} style={{ '--delay': `${delay}s`, ...style }} {...rest} />
}
