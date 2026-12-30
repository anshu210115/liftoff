import SectionHeading from '../components/ui/SectionHeading'
import { BlogList } from '../components/ui/BlogCard'
import Cta from '../sections/Cta'
import { blogs } from '../data/blogs'

export default function Blogs() {
  return (
    <>
      <section className="pb-ss pt-sl">
        <div className="container-l">
          <SectionHeading
            hero
            tag="THE Liftoff JOURNAL"
            title="Actionable Insights for Smarter Financial Growth."
            titleClass="mb-g7 mt-g6 max-w-[760px]"
            para="Expert articles, guides, and resources for growing businesses."
            paraClass="max-w-[500px]"
          />
          <BlogList posts={blogs} />
        </div>
      </section>
      <Cta />
    </>
  )
}
