import Tag from '../components/ui/Tag'
import Accordion from '../components/ui/Accordion'
import Reveal from '../components/ui/Reveal'
import { SubTitle } from '../components/ui/SplitText'
import { faqs } from '../data/faqs'

export default function Faq() {
  return (
    <section className="py-ss">
      <div className="container-l">
        <div className="flex items-start justify-between gap-g12 tab:flex-col tab:items-stretch tab:justify-start">
          <div className="w-full max-w-[500px]">
            <div className="mb-sc flex flex-col items-start justify-start text-left">
              <Tag>FAQ</Tag>
              <div className="mb-g7 mt-g6 w-full max-w-[440px]">
                <SubTitle>Common Questions and Answers</SubTitle>
              </div>
              <Reveal delay={0.2} className="text-copy">
                Track business performance, monitor growth metrics, and gain real-time insights through powerful analytics designed for modern SaaS teams.
              </Reveal>
            </div>
          </div>
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
