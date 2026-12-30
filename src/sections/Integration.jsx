import SectionHeading from '../components/ui/SectionHeading'
import BgVideo from '../components/ui/BgVideo'
import { videos } from '../assets'

export default function Integration() {
  return (
    <section className="py-ss">
      <div className="container-l">
        <SectionHeading
          tag="Integration"
          title="Connect Effortlessly With Your Essential Business Tools"
          titleClass="mt-g6 max-w-[700px]"
        />
        <div className="relative h-[326px] w-full overflow-clip">
          <BgVideo video={videos.integration} className="z-[2] h-full w-full" />
        </div>
      </div>
    </section>
  )
}
