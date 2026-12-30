import { Link } from 'react-router-dom'
import HoverText from './HoverText'
import { icons } from '../../assets'

// `variant="secondary"` hides the arrow, like the template's second button style.
export default function Button({ to = '/contact', children, variant = 'base', className = '', wrapClassName = '' }) {
  const external = /^https?:/.test(to)
  const classes = `group flex items-center justify-center gap-g4 whitespace-nowrap rounded-r1 bg-primary px-6 py-3 text-body-l text-white transition-transform duration-300 ease-glide active:scale-[0.97] xs:gap-[14px] xs:py-2 xs:pl-4 xs:pr-2 ${className}`

  const content = (
    <>
      <span className="flex h-6 flex-col overflow-clip xs:h-5">
        <HoverText text={children} />
      </span>
      {variant === 'base' && (
        <img
          src={icons.arrow}
          alt=""
          width="24"
          height="24"
          className="h-6 w-6 min-w-6 transition-transform duration-500 ease-glide group-hover:rotate-45 xs:h-5 xs:w-5 xs:min-w-5"
        />
      )}
    </>
  )

  return (
    <div className={`inline-block ${wrapClassName}`}>
      {external ? (
        <a href={to} target="_blank" rel="noreferrer" aria-label={children} className={classes}>
          {content}
        </a>
      ) : (
        <Link to={to} aria-label={children} className={classes}>
          {content}
        </Link>
      )}
    </div>
  )
}
