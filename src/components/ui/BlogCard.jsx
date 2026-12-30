import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export function BlogMeta({ category, date }) {
  return (
    <div className="flex items-center justify-start gap-g6">
      <div className="rounded-r1 bg-line-soft px-g6 py-g3">
        <div>{category}</div>
      </div>
      <div className="text-copy">{date}</div>
    </div>
  )
}

export default function BlogCard({ post }) {
  return (
    <Link to={`/blogs/${post.slug}`} className="group flex h-full flex-col justify-between gap-g8">
      <div className="overflow-clip rounded-rc">
        <Reveal variant="zoom">
          <img
            src={post.image}
            alt=""
            width="400"
            height="300"
            loading="lazy"
            className="h-[232px] w-full transition-transform duration-700 ease-glide group-hover:rotate-2 group-hover:scale-110"
          />
        </Reveal>
      </div>
      <div className="flex flex-col items-start justify-start gap-g7">
        <BlogMeta category={post.category} date={post.date} />
        <div className="text-h6 font-medium leading-[130%]">{post.title}</div>
      </div>
    </Link>
  )
}

export function BlogList({ posts }) {
  return (
    <div role="list" className="grid grid-cols-3 gap-x-gc gap-y-g12 tab:grid-cols-2 mob:grid-cols-1">
      {posts.map((post, i) => (
        <Reveal role="listitem" key={post.slug} delay={(i % 3) * 0.08}>
          <BlogCard post={post} />
        </Reveal>
      ))}
    </div>
  )
}
