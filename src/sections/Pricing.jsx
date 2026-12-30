import Tag from '../components/ui/Tag'
import PricingToggle from '../components/ui/PricingToggle'
import { SubTitle, HeroTitle } from '../components/ui/SplitText'

export default function Pricing({ page = false }) {
  return (
    <section className={page ? 'pb-ss pt-sl' : 'py-ss'}>
      <div className="container-l">
        <div className="mb-sc flex items-end justify-between gap-gc">
          <div className="flex flex-col items-start justify-start gap-g6 text-left">
            <Tag>Pricing</Tag>
            {page ? (
              <div className="w-full max-w-[570px]">
                <HeroTitle>Flexible pricing for every business stage</HeroTitle>
              </div>
            ) : (
              <div className="w-full max-w-[410px]">
                <SubTitle>Simple Pricing For Every Stage</SubTitle>
              </div>
            )}
          </div>
        </div>
        <PricingToggle />
        {page && (
          <div className="mt-g11 text-center">
            <div className="text-body-l text-dark">All plans include a 14-day free trial. No credit card required.</div>
          </div>
        )}
      </div>
    </section>
  )
}
