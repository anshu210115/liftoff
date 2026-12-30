import { motion, useMotionValue, useSpring } from 'framer-motion'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { HeroTitle, HeroPara } from '../components/ui/SplitText'
import { hero, icons } from '../assets'

function Dashboard() {
  const tiltX = useMotionValue(-2)
  const tiltY = useMotionValue(-2)
  const rotateX = useSpring(tiltX, { stiffness: 80, damping: 20 })
  const rotateY = useSpring(tiltY, { stiffness: 80, damping: 20 })

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    tiltY.set(-2 + 4 * ((e.clientX - rect.left) / rect.width))
    tiltX.set(-2 + 4 * ((e.clientY - rect.top) / rect.height))
  }
  const onLeave = () => {
    tiltX.set(-2)
    tiltY.set(-2)
  }

  return (
    <Reveal variant="tilt" delay={0.45} className="w-full">
      <motion.div
        className="flex w-full items-start justify-center"
        style={{ rotateX, transformPerspective: 1000 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <motion.img
          src={hero.dashboard}
          alt=""
          width="960"
          height="410"
          className="h-full max-h-[388px] w-full max-w-[960px] object-contain"
          style={{ y: 10, rotateY, transformPerspective: 400 }}
        />
      </motion.div>
    </Reveal>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-clip pt-[134px] xs:pt-[100px] xxl:flex xxl:h-screen xxl:min-h-screen xxl:items-end xxl:justify-center">
      <div className="container-l xxl:h-full">
        <div className="relative z-[2] flex flex-col items-center gap-16 mob:gap-10 xxl:h-full xxl:justify-between">
          <div className="flex flex-col items-center text-center xxl:mt-auto">
            <Reveal className="mb-g6 flex items-center gap-g6 rounded-r3 bg-tag px-g6 py-g3">
              <img src={icons.sparkle} alt="" width="24" height="24" className="h-6 w-6 animate-tag-icon object-contain" />
              <div className="text-body-s">Introducing Liftoff 2.0 - Now with Al workflows</div>
            </Reveal>
            <div className="w-full max-w-[700px]">
              <HeroTitle>Launch Your Software Product With Confidence</HeroTitle>
            </div>
            <div className="mb-g11 mt-g7 w-full max-w-[520px]">
              <HeroPara>
                A fast, modern and conversion-focused template designed for SaaS start-ups, AI tools and digital products. Turn visitors into customers.
              </HeroPara>
            </div>
            <Reveal delay={0.4}>
              <Button to="/contact">Contact us</Button>
            </Reveal>
          </div>
          <Dashboard />
        </div>
      </div>
      <Reveal as="img" variant="fade" src={hero.bg} alt="" className="absolute inset-x-0 bottom-0 h-full w-full" />
      <Reveal as="img" variant="fade" src={hero.bgLines} alt="" className="absolute inset-x-0 bottom-0 h-full w-full" />
    </section>
  )
}
