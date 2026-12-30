import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { icons } from '../../assets'
import { glide } from '../../motion'

const settle = { duration: 0.5, ease: glide }

export function AccordionItem({ question, answer, delay }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal
      delay={delay}
      className={`cursor-pointer rounded-rc border bg-tint p-g9 transition-colors duration-500 xs:p-5 ${
        open ? 'border-primary' : 'border-line'
      }`}
      onClick={() => setOpen((o) => !o)}
      role="button"
      aria-expanded={open}
    >
      <div className="flex items-center justify-between gap-g6">
        <div className="justify-start gap-3 xs:items-start">
          <div className="whitespace-pre-wrap text-h5 font-medium">{question}</div>
        </div>
        <div className="flex h-[25px] w-6 min-w-6 items-center justify-center rounded-r1 bg-primary xs:h-[30px] xs:w-[30px] xs:min-w-[30px]">
          <motion.img
            src={icons.plus}
            alt=""
            width="12"
            height="12"
            className="h-3 w-3"
            animate={{ rotate: open ? 45 : 0 }}
            transition={settle}
          />
        </div>
      </div>
      <motion.div
        className="w-full overflow-hidden"
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={settle}
      >
        <div className="mt-g6 mob:mt-4">
          <p>{answer}</p>
        </div>
      </motion.div>
    </Reveal>
  )
}

export default function Accordion({ items }) {
  return (
    <div className="flex w-full max-w-[530px] flex-col gap-g7 tab:max-w-none">
      {items.map((item, i) => (
        <AccordionItem key={item.question} delay={i * 0.06} {...item} />
      ))}
    </div>
  )
}
