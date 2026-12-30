import { NavLink } from 'react-router-dom'
import { brand } from '../../assets'

export default function Brand({ light = false }) {
  return (
    <NavLink
      to="/"
      end
      className={({ isActive }) =>
        `flex items-center justify-start ${isActive ? 'gap-[14px] mob:gap-[10px] xs:gap-g4' : 'gap-g4'}`
      }
    >
      <img
        src={light ? brand.logoLight : brand.logoDark}
        alt=""
        width="30"
        height="38"
        className="h-[38px] w-[30px] object-contain xs:h-6 xs:w-6"
      />
      <div className={`text-h4 font-bold leading-[115%] ${light ? 'text-white' : 'text-dark'}`}>Liftoff</div>
    </NavLink>
  )
}
