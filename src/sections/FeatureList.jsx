import Reveal from '../components/ui/Reveal'
import BgVideo from '../components/ui/BgVideo'
import { featureCardBg, icons } from '../assets'

function FeatureContent({ feature }) {
  return (
    <div className="flex flex-col items-start justify-between gap-16 mob:w-full">
      <Reveal className="flex w-full max-w-[474px] flex-col items-start gap-g7">
        <div className="text-h3 font-medium leading-[110%]">{feature.title}</div>
        <div className="w-full max-w-[388px]">
          <div className="text-copy">{feature.summary}</div>
        </div>
      </Reveal>
      <div className="flex flex-col items-start gap-g7">
        {feature.items.map((item, i) => (
          <Reveal key={item} delay={0.1 + i * 0.07} className="flex items-center gap-g6">
            <img src={icons.tick} alt="" width="20" height="20" className="h-5 w-5 min-w-5" />
            <div className="text-body-l font-medium text-dark">{item}</div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function FeatureCard({ video }) {
  return (
    <Reveal
      className="flex w-full max-w-[458px] items-center justify-center overflow-clip rounded-rc bg-cover bg-center bg-no-repeat p-[52px] mob:max-w-none xs:px-[15px]"
      style={{ backgroundImage: `url(${featureCardBg})` }}
    >
      <div className="relative h-[240px] w-full max-w-[354px] overflow-clip rounded-rc bg-white">
        <BgVideo video={video} className="z-[2] h-full w-full" />
      </div>
    </Reveal>
  )
}

export function FeatureRow({ feature }) {
  const layout = feature.reverse ? 'tab:flex-row tab:flex-wrap-reverse' : 'tab:flex-col'
  const content = <FeatureContent feature={feature} />
  const card = <FeatureCard video={feature.video} />

  return (
    <div className={`flex items-center justify-between gap-g12 tab:items-start tab:justify-start ${layout}`}>
      {feature.reverse ? (
        <>
          {card}
          {content}
        </>
      ) : (
        <>
          {content}
          {card}
        </>
      )}
    </div>
  )
}

export default function FeatureList({ items }) {
  return (
    <div className="flex flex-col gap-sc">
      {items.map((feature) => (
        <FeatureRow key={feature.title} feature={feature} />
      ))}
    </div>
  )
}
