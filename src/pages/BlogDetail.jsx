import { useParams } from 'react-router-dom'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { BlogList, BlogMeta } from '../components/ui/BlogCard'
import { HeroTitle, HeroPara, SubTitle } from '../components/ui/SplitText'
import Cta from '../sections/Cta'
import NotFound from './NotFound'
import { blogs } from '../data/blogs'

function Block({ block }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>
  if (block.type === 'ul')
    return (
      <ul role="list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  return <p>{block.text}</p>
}

export default function BlogDetail() {
  const { slug } = useParams()
  const post = blogs.find((b) => b.slug === slug)
  if (!post) return <NotFound />

  const recent = blogs.filter((b) => b.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="pb-ss pt-sl">
        <div className="container-l">
          <div className="mb-sc flex flex-col items-center justify-start text-center">
            <Reveal>
              <BlogMeta category={post.category} date={post.date} />
            </Reveal>
            <div className="mb-g7 mt-g6 w-full max-w-[760px]">
              <HeroTitle>{post.title}</HeroTitle>
            </div>
            <div className="w-full max-w-[600px]">
              <HeroPara as="div" className="text-copy">
                {post.summary}
              </HeroPara>
            </div>
          </div>
          <div className="overflow-clip rounded-rc">
            <Reveal
              as="img"
              variant="zoom"
              delay={0.4}
              src={post.image}
              alt=""
              width="1500"
              height="600"
              className="h-full max-h-[524px] w-full"
            />
          </div>
          <div className="mx-auto mt-sc flex w-full max-w-[720px] flex-col gap-g12">
            {post.body.map((section, i) => (
              <Reveal key={i} className="rich-text">
                {section.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </Reveal>
            ))}
          </div>
          <div className="mt-sm">
            <div className="mb-sc flex items-center justify-between gap-gc">
              <SubTitle>Recent blogs</SubTitle>
              <Reveal>
                <Button to="/blogs">View All</Button>
              </Reveal>
            </div>
            <BlogList posts={recent} />
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
