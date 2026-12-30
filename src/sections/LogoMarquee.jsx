import Reveal from '../components/ui/Reveal'
import { logos } from '../assets'

const fade = 'absolute bottom-0 h-[60px] w-[200px] min-w-[200px] from-bg to-white/0 mob:h-10 mob:w-[100px] mob:min-w-[100px]'

export default function LogoMarquee() {
  return (
    <Reveal delay={0.2} className="relative flex flex-col items-center gap-g11 pt-sc">
      <div className="px-ci text-center">
        <div className="text-body-l text-dark">Trusted by fast-growing teams worldwide</div>
      </div>
      <div className="w-full">
        <div className="flex items-center justify-center gap-g12 overflow-clip">
          {[0, 1, 2, 3].map((loop) => (
            <div key={loop} className="flex shrink-0 animate-marquee items-center justify-center gap-g12" aria-hidden={loop > 0 || undefined}>
              {logos.map((src) => (
                <img key={src} src={src} alt="" className="h-[37px] w-[258px] max-w-none object-contain mob:h-7 mob:w-40" />
              ))}
            </div>
          ))}
        </div>
        <div className={`${fade} left-0 bg-gradient-to-r`} />
        <div className={`${fade} right-0 bg-gradient-to-l`} />
      </div>
    </Reveal>
  )
}
