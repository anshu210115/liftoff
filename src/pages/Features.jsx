import SectionHeading from '../components/ui/SectionHeading'
import FeatureList from '../sections/FeatureList'
import Faq from '../sections/Faq'
import Cta from '../sections/Cta'
import { features, extraFeatures } from '../data/features'

export default function FeaturesPage() {
  return (
    <>
      <section className="pb-ss pt-sl">
        <div className="container-l">
          <SectionHeading
            hero
            tag="PLATFORM FEATURES"
            title="Everything you need to run financial operations"
            titleClass="mb-g7 mt-g6 max-w-[760px]"
            para="Powerful tools designed to automate workflows, improve visibility, and accelerate business growth."
            paraClass="max-w-[420px]"
          />
          <FeatureList items={[...features, ...extraFeatures]} />
        </div>
      </section>
      <Faq />
      <Cta />
    </>
  )
}
