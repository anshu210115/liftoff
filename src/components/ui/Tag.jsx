import Reveal from './Reveal'
import { icons } from '../../assets'

export default function Tag({ children }) {
  return (
    <Reveal className="flex items-center justify-start gap-g4">
      <img src={icons.sparkle} alt="" width="24" height="24" className="h-6 w-6 animate-tag-icon object-contain" />
      <div className="tag-text">{children}</div>
    </Reveal>
  )
}
