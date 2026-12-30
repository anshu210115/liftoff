import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import BgVideo from '../components/ui/BgVideo'
import { SubTitle } from '../components/ui/SplitText'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { videos } from '../assets'
import { glide } from '../motion'

export default function Cta() {
  const isDesktop = useIsDesktop()

  return (
    <section className="pb-sm pt-ss">
      <div className="container-l">
        <motion.div
          className="relative isolate flex flex-col items-center justify-start overflow-clip rounded-rc bg-lavender px-ci py-sc text-center"
          style={{ transformPerspective: 500 }}
          initial={isDesktop ? { rotateX: 10 } : false}
          whileInView={{ rotateX: 0 }}
          viewport={{ once: true, margin: '0px 0px -50% 0px' }}
          transition={{ duration: 1.5, ease: glide }}
        >
          <div className="w-full max-w-[750px] tab:max-w-[600px]">
            <SubTitle>Launch Your Next SaaS Product Website Faster Today</SubTitle>
          </div>
          <Reveal delay={0.2} className="mb-g11 mt-g7 w-full max-w-[465px]">
            <div className="text-copy">
              Create a modern, high-converting software website with Liftoff and launch your product with confidence.
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <Button to="/contact">Start Building Today</Button>
          </Reveal>
          <BgVideo video={videos.cta} className="!absolute inset-0 -z-10 h-full w-full" />
        </motion.div>
      </div>
    </section>
  )
}
