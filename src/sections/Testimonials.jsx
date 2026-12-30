import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { testimonials } from '../data/home'
import { icons } from '../assets'
import { glide } from '../motion'

const arrow = 'absolute bottom-g9 z-[3] h-12 w-12 cursor-pointer rounded-r1 transition-transform duration-500 ease-glide hover:scale-90'

function ReviewCard({ item }) {
  return (
    <div className="flex justify-start gap-g11 rounded-rc bg-cloud p-g9 mob:flex-col">
      <div className="overflow-clip rounded-rc">
        <img src={item.image} alt="" width="500" height="600" loading="lazy" className="h-[288px] w-full max-w-[282px] mob:h-auto mob:max-w-none" />
      </div>
      <div className="flex w-full max-w-[392px] flex-col items-start justify-between pt-g9 mob:gap-[100px] mob:pt-0">
        <div className="text-h6 font-medium leading-[130%]">{item.quote}</div>
        <div className="flex items-center justify-start gap-g7 xs:flex-col xs:items-start xs:justify-between">
          <img src={item.image} alt="" width="48" height="48" loading="lazy" className="h-12 w-12 min-w-12 rounded-full" />
          <div className="flex flex-col items-start gap-g1">
            <div className="text-body-l text-dark">{item.name}</div>
            <div className="text-body-s text-copy">{item.role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 1])
  const go = (step) =>
    setState(([i]) => [(i + step + testimonials.length) % testimonials.length, step])

  return (
    <section className="py-ss">
      <div className="container-l">
        <SectionHeading tag="TESTIMONIALS" title="Loved by Founders and Product Teams" titleClass="mt-g6 max-w-[530px]" />
        <Reveal className="relative mx-auto w-full max-w-[754px] rounded-rc border border-line bg-cloud mob:max-w-none">
          <div className="relative grid w-full overflow-hidden rounded-rc">
            {testimonials.map((item) => (
              <div key={item.name} className="invisible [grid-area:1/1]" aria-hidden="true">
                <ReviewCard item={item} />
              </div>
            ))}
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                className="[grid-area:1/1]"
                // The new card slides over the old one, which drifts the same way underneath it.
                variants={{
                  enter: (dir) => ({ x: `${dir * 100}%`, zIndex: 2 }),
                  center: { x: '0%', zIndex: 2 },
                  exit: (dir) => ({ x: `${dir * -30}%`, zIndex: 1 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.8, ease: glide, zIndex: { duration: 0 } }}
              >
                <ReviewCard item={testimonials[index]} />
              </motion.div>
            </AnimatePresence>
          </div>
          <button
            type="button"
            aria-label="previous slide"
            onClick={() => go(-1)}
            className={`${arrow} right-[84px]`}
            style={{
              backgroundImage: `url("${icons.sliderPrev}"), linear-gradient(#0000000f, #0000000f)`,
              backgroundPosition: '50%, 0 0',
              backgroundRepeat: 'no-repeat, repeat',
            }}
          />
          <button
            type="button"
            aria-label="next slide"
            onClick={() => go(1)}
            className={`${arrow} right-g9 bg-primary bg-center bg-no-repeat`}
            style={{ backgroundImage: `url("${icons.sliderNext}")` }}
          />
        </Reveal>
      </div>
    </section>
  )
}
