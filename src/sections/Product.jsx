import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { productItems } from '../data/home'
import { product } from '../assets'

function Overlay({ src, className, size, delay }) {
  return (
    <div className={`absolute xs:scale-[.8] ${className}`}>
      <Reveal as="img" variant="flip" delay={delay} src={src} alt="" className={`rounded-rc ${size}`} />
    </div>
  )
}

export default function Product() {
  return (
    <section className="py-ss">
      <div className="container-l">
        <SectionHeading
          tag="PRODUCT"
          title="A Dashboard Designed For Modern Teams"
          titleClass="mb-g7 mt-g6 max-w-[530px]"
          para="Clean interfaces, actionable insights and powerful automation tools - all in one place."
        />
        <div className="flex items-center justify-between gap-g12 tab:flex-col tab:items-start tab:justify-start mob:items-stretch">
          <div className="flex w-full max-w-[470px] flex-col gap-g7 mob:max-w-none">
            {productItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="flex items-start justify-start gap-g7 rounded-rc bg-primary p-g7">
                <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-r1 border border-line bg-white">
                  <img src={item.icon} alt="" width="24" height="24" className="h-6 w-6" />
                </div>
                <div className="flex flex-col items-start gap-g6">
                  <div className="text-h6 font-medium leading-[130%] text-white">{item.title}</div>
                  <div className="text-light">{item.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="relative overflow-clip rounded-rc xs:flex xs:flex-col">
            <Reveal as="img" variant="zoom" loading="lazy" src={product.main} alt="" width="600" height="600" className="h-[435px] w-full max-w-[530px] mob:h-auto mob:max-w-none" />
            <Overlay src={product.revenue} delay={0.2} size="h-[156px] w-[156px]" className="left-4 top-4 xs:-left-[6px]" />
            <Overlay
              src={product.overview}
              delay={0.3}
              size="h-[107px] w-[215px]"
              className="bottom-[130px] right-4 mob:bottom-[140px] xs:-right-3 xs:bottom-20 xs:mb-[10px]"
            />
            <Overlay src={product.workflow} delay={0.4} size="h-[100px] w-[238px]" className="bottom-10 left-4 mob:bottom-4 xs:-left-[6px] xs:bottom-0" />
          </div>
        </div>
      </div>
    </section>
  )
}
