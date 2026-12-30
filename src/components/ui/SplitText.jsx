import { Fragment } from 'react'
import Reveal from './Reveal'
import { useReveal } from '../../hooks/useReveal'

// Headings rise in word by word. Words stay whole, so kerning and line breaks match plain text.
export default function SplitText({ as: Tag, delay = 0.08, className, children }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} data-split="" className={className} style={{ '--delay': `${delay}s` }}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span style={{ '--i': i }}>{word}</span>
        </Fragment>
      ))}
    </Tag>
  )
}

export function SubTitle({ children, as = 'h2', className }) {
  return (
    <SplitText as={as} className={className}>
      {children}
    </SplitText>
  )
}

export function HeroTitle({ children, className }) {
  return (
    <SplitText as="h1" className={className}>
      {children}
    </SplitText>
  )
}

export function HeroPara({ children, as = 'p', className }) {
  return (
    <Reveal as={as} delay={0.3} className={className}>
      {children}
    </Reveal>
  )
}
