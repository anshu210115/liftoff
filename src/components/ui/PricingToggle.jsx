import { useState } from 'react'
import Button from './Button'
import Reveal from './Reveal'
import { billing } from '../../data/pricing'
import { icons } from '../../assets'

// Every billing period's price sits in the same spot, so switching rolls the figure over
// and nothing around it moves.
function Price({ prices, active }) {
  if (prices.every((price) => price === prices[0])) return prices[0]

  return (
    <span className="inline-grid overflow-clip">
      {prices.map((price, i) => (
        <span
          key={i}
          aria-hidden={i !== active}
          className={`transition duration-500 ease-glide [grid-area:1/1] ${
            i === active ? '' : `opacity-0 ${i < active ? '-translate-y-full' : 'translate-y-full'}`
          }`}
        >
          {price}
        </span>
      ))}
    </span>
  )
}

// All feature lists share one grid cell. The panel is always as tall as the longest one, so
// changing plans never pushes the page around.
function FeatureLists({ plans, active }) {
  return (
    <div className="grid">
      {plans.map((plan, i) => (
        <div
          key={plan.name}
          aria-hidden={i !== active}
          className={`flex flex-col gap-g7 transition-[opacity,visibility] [grid-area:1/1] ${
            i === active ? 'delay-100 duration-300' : 'invisible opacity-0 duration-150'
          }`}
        >
          {plan.features.map((feature, j) => (
            <div
              key={feature}
              style={{ transitionDelay: i === active ? `${100 + j * 30}ms` : '150ms' }}
              className={`flex items-center justify-between gap-g6 transition-transform ease-glide ${
                i === active ? 'duration-500' : 'translate-y-2 duration-0'
              }`}
            >
              <div className="text-copy">{feature}</div>
              <img src={icons.priceTick} alt="" width="20" height="20" className="h-5 w-5 min-w-5" />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function PlanPicker({ period }) {
  const [active, setActive] = useState(0)
  const { plans } = billing[period]

  return (
    <Reveal delay={0.1} className="flex w-full flex-row-reverse flex-wrap tab:flex-col">
      <div role="tablist" className="ml-auto flex w-full max-w-[592px] flex-col gap-g7 tab:mb-g12 tab:ml-0 tab:max-w-none">
        {plans.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex cursor-pointer items-start justify-start gap-g10 rounded-rc bg-tint p-g9 text-left transition-colors duration-300 ${
              i === active ? 'bg-primary text-white' : 'text-dark'
            }`}
          >
            <div className="h-5 w-5 min-w-5 rounded-full border border-line bg-white" />
            <div className="flex flex-col items-start justify-start">
              <div>{p.name}</div>
              <div className="mb-4 mt-6">
                <div className="text-h4 font-semibold leading-[115%]">
                  <Price prices={billing.map((b) => b.plans[i].price)} active={period} />
                  {p.period && <span className="text-body font-normal leading-[140%]"> {p.period}</span>}
                </div>
              </div>
              <div>{p.note}</div>
            </div>
          </button>
        ))}
      </div>
      <div className="relative mr-5 w-full max-w-[468px] tab:mr-0 tab:max-w-none">
        <div className="flex h-full flex-col justify-between rounded-rc border border-line bg-tint p-g9 tab:gap-[100px]">
          <div className="flex flex-col gap-g11">
            <div className="flex flex-col items-start justify-start gap-g7 border-b border-line pb-g11">
              <div className="text-h5 font-semibold leading-[120%]">Features</div>
              <div className="text-copy">Everything you need to scale your workflow</div>
            </div>
            <FeatureLists plans={plans} active={active} />
          </div>
          <Button to="/contact" variant="secondary" wrapClassName="w-full" className="w-full">
            Start Free Trial
          </Button>
        </div>
      </div>
    </Reveal>
  )
}

export default function PricingToggle() {
  const [period, setPeriod] = useState(0)

  return (
    <div className="flex flex-col items-end justify-start tab:items-start">
      <Reveal
        role="tablist"
        className="relative bottom-[110px] isolate flex items-start justify-end overflow-clip rounded-r2 bg-dark tab:bottom-0 tab:mb-sc"
      >
        {billing.map((b, i) => (
          <button
            key={b.label}
            type="button"
            role="tab"
            aria-selected={i === period}
            onClick={() => setPeriod(i)}
            className="relative cursor-pointer overflow-clip px-6 py-3 font-medium text-white"
          >
            {/* One tab's fill slides out towards the other as that one's slides in, so it reads as a single moving pill. */}
            <span
              className={`absolute inset-0 bg-primary transition-transform duration-500 ease-glide ${
                i === period ? '' : i < period ? 'translate-x-full' : '-translate-x-full'
              }`}
            />
            <span className="relative z-[1]">{b.label}</span>
          </button>
        ))}
      </Reveal>
      <PlanPicker period={period} />
    </div>
  )
}
