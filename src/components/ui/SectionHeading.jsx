import Tag from './Tag'
import Reveal from './Reveal'
import { SubTitle, HeroTitle } from './SplitText'

// Centered (or left-aligned) tag + title + optional paragraph block (`.sub-wrapper`).
export default function SectionHeading({
  tag,
  title,
  titleClass = '',
  para,
  paraClass = 'max-w-[400px]',
  align = 'center',
  hero = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <div className={`mb-sc flex flex-col justify-start ${alignment} ${className}`}>
      {tag && <Tag>{tag}</Tag>}
      <div className={`w-full ${titleClass}`}>{hero ? <HeroTitle>{title}</HeroTitle> : <SubTitle>{title}</SubTitle>}</div>
      {para && (
        <Reveal delay={0.2} className={`w-full text-copy ${paraClass}`}>
          {para}
        </Reveal>
      )}
    </div>
  )
}
