import { NavLink } from 'react-router-dom'
import HoverText from '../ui/HoverText'

export default function NavItem({ to, label, light = false }) {
  const tone = light ? 'text-body text-light' : 'text-body-l text-dark'
  return (
    <NavLink
      to={to}
      end
      aria-label={label}
      className={`group flex h-6 flex-col overflow-clip whitespace-nowrap leading-[1.4] xs:h-5 ${tone}`}
    >
      <HoverText text={label} />
    </NavLink>
  )
}
