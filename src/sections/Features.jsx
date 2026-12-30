import SectionHeading from '../components/ui/SectionHeading'
import FeatureList from './FeatureList'
import { features } from '../data/features'

export default function Features() {
  return (
    <section className="pb-ss pt-sm">
      <div className="container-l">
        <SectionHeading
          tag="FEATURES"
          title="Everything You Need To Scale Faster"
          titleClass="mb-g7 mt-g6 max-w-[600px] mob:max-w-[400px] xs:max-w-[280px]"
          para="Powerful features designed to help start-up's streamline workflows, improve productivity and grow revenue."
        />
        <FeatureList items={features} />
      </div>
    </section>
  )
}
