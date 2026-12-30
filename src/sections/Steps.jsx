import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Tag from '../components/ui/Tag'
import Reveal from '../components/ui/Reveal'
import { SubTitle } from '../components/ui/SplitText'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { steps } from '../data/home'
import { glide } from '../motion'

const cardTones = ['bg-lavender', 'relative z-[3] bg-pale', 'bg-cloud']
const fanned = [{ x: '50%', y: '10%', rotate: -10 }, null, { x: '-50%', y: '10%', rotate: 10 }]

function StepCard({ step, index, play, isDesktop }) {
  const className = `flex flex-col items-start justify-between gap-16 rounded-rc p-g9 ${cardTones[index]}`
  const body = (
    <>
      <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full border-4 border-white">
        <div className="tag-text">{step.number}</div>
      </div>
      <div className="mx-auto flex h-[82px] w-[82px] min-w-[82px] items-center justify-center rounded-r2 bg-white">
        <img src={step.icon} alt="" width="52" height="52" className="h-[52px] w-[52px]" />
      </div>
      <div className="flex flex-col items-start gap-g6">
        <div className="text-h6 font-medium leading-[130%]">{step.title}</div>
        <div className="text-copy">{step.text}</div>
      </div>
    </>
  )

  if (!isDesktop) {
    return (
      <Reveal delay={index * 0.08} className={className}>
        {body}
      </Reveal>
    )
  }

  const from = fanned[index]
  if (!from) return <div className={className}>{body}</div>

  return (
    <motion.div
      className={className}
      initial={from}
      animate={play ? { x: 0, y: 0, rotate: 0 } : from}
      transition={{ duration: 1.5, ease: glide }}
    >
      {body}
    </motion.div>
  )
}

export default function Steps() {
  const ref = useRef(null)
  const play = useInView(ref, { once: true, margin: '0px 0px -50% 0px' })
  const isDesktop = useIsDesktop()

  return (
    <section className="py-ss">
      <div className="container-l">
        <div className="mb-sc flex items-end justify-between gap-gc tab:flex-col tab:items-start">
          <div className="flex flex-col items-start justify-start gap-g6 text-left">
            <Tag>HOW IT WORKS</Tag>
            <div className="w-full max-w-[500px]">
              <SubTitle>Launch Your Workflow Faster Today</SubTitle>
            </div>
          </div>
          <Reveal delay={0.2} className="w-full max-w-[322px] text-right text-copy tab:text-left">
            Automate tasks, manage workflows, and scale operations faster with powerful AI software.
          </Reveal>
        </div>
        <div ref={ref} className="grid grid-cols-3 gap-gc tab:grid-cols-2 mob:grid-cols-1">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} play={play} isDesktop={isDesktop} />
          ))}
        </div>
      </div>
    </section>
  )
}
