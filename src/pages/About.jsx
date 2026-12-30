import Tag from '../components/ui/Tag'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { HeroTitle, HeroPara, SubTitle } from '../components/ui/SplitText'
import LogoMarquee from '../sections/LogoMarquee'
import Faq from '../sections/Faq'
import Cta from '../sections/Cta'
import { about, icons } from '../assets'

const counters = [
  ['50K+', 'Active users'],
  ['120+', 'Countries'],
  ['99.9%', 'Platform uptime'],
  ['$2B+', 'Active users'],
]

const missions = [
  {
    icon: icons.info,
    title: 'Mission',
    text: 'Empowering businesses with intelligent AI solutions, seamless automation, and SaaS tools to improve productivity, simplify workflows, and drive sustainable growth with confidence every day.',
  },
  {
    icon: icons.check,
    title: 'Vision',
    text: 'Creating a future where every organization can access intelligent technology, unlock real-time insights, optimize operations, and achieve sustainable growth through AI-powered innovation.',
  },
]

const values = [
  { icon: icons.heart, title: 'Innovation first', text: 'Streamlining workflows with intelligent automation' },
  { icon: icons.medal, title: 'Customer success', text: 'Empowering teams through AI-driven innovation' },
  { icon: icons.shield, title: 'Security matters', text: 'Enterprise-grade protection for sensitive user data.' },
  { icon: icons.users, title: 'Always improving', text: 'Always evolving to support changing business goals.' },
]

const story = [
  'We saw businesses struggling with disconnected tools, fragmented workflows, and time-consuming manual tasks. Liftoff was built to bring everything together in one powerful platform, helping teams automate processes, improve productivity, make smarter decisions, and accelerate growth.',
  'Our journey started with one simple goal. We wanted to help businesses simplify operations, eliminate inefficiencies, and unlock greater productivity through a unified platform powered by modern SaaS technology and intelligent AI solutions.',
  'Our story began with a clear vision: simplify workflows, empower teams with AI-driven solutions, and help businesses grow smarter with confidence.',
]

function AboutHero() {
  const images = [
    [about.left, 'h-[410px] tab:h-[300px]'],
    [about.middle, 'h-[538px] tab:h-[400px]'],
    [about.right, 'h-[410px] tab:h-[300px]'],
  ]
  return (
    <section className="pb-ss pt-sl">
      <div className="container-l">
        <div className="mb-sc flex items-start justify-between tab:flex-col tab:justify-start tab:gap-g12">
          <div className="flex w-full max-w-[520px] flex-col items-start justify-start gap-g6">
            <Tag>About Liftoff</Tag>
            <HeroTitle>Confident Financial Operations</HeroTitle>
          </div>
          <div className="flex max-w-[438px] flex-col items-start justify-start gap-g9">
            <HeroPara as="div" className="text-copy">
              Liftoff helps modern businesses streamline their operations through AI-powered automation, smart analytics, workflow optimization, and intelligent software solutions.
            </HeroPara>
            <HeroPara as="div" className="text-copy">
              Liftoff is an AI and SaaS platform that helps businesses manage, automate, and optimize their workflows in one simple, powerful, and easy-to-use environment.
            </HeroPara>
          </div>
        </div>
        <div className="grid grid-cols-3 place-items-center gap-gc [justify-items:stretch]">
          {images.map(([src, height], i) => (
            <div key={src} className="overflow-clip rounded-rc">
              <Reveal as="img" variant="zoom" delay={0.3 + i * 0.1} src={src} alt="" width="400" height="500" className={`w-full mob:h-auto ${height}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="py-sm">
      <div className="container-l">
        <div className="flex items-start justify-between tab:flex-col tab:justify-start">
          <div className="mb-sc flex flex-col items-start justify-start text-left">
            <Tag>FEATURES</Tag>
            <div className="mt-g6 w-full max-w-[480px]">
              <SubTitle>Our journey started with one simple goal.</SubTitle>
            </div>
          </div>
          <div className="flex w-full max-w-[438px] flex-col items-start justify-start gap-g9 tab:max-w-[700px] mob:max-w-none">
            {story.map((text, i) => (
              <Reveal as="p" key={text} delay={i * 0.08}>
                {text}
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-sc grid grid-cols-4 gap-g5 mob:grid-cols-2">
          {counters.map(([value, label], i) => (
            <Reveal key={i} delay={i * 0.08} className="flex flex-col items-start justify-start gap-g7">
              <div className="text-h1 font-semibold leading-[105%] text-primary">{value}</div>
              <div className="text-body-l text-copy">{label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Mission() {
  return (
    <section className="bg-lavender py-sm">
      <div className="container-l">
        <div className="grid grid-cols-2 gap-gc mob:grid-cols-1">
          {missions.map((m, i) => (
            <Reveal key={m.title} variant="flip" delay={i * 0.12} className="flex flex-col items-start justify-start gap-g11 rounded-rc bg-white p-g9">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-neutral">
                <img src={m.icon} alt="" width="24" height="24" className="h-6 w-6 object-contain" />
              </div>
              <div className="flex flex-col items-start justify-start gap-g7">
                <div className="text-h4 font-medium uppercase leading-[115%]">{m.title}</div>
                <div className="text-copy">{m.text}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section className="pb-ss pt-sm">
      <div className="container-l">
        <SectionHeading tag="CORE VALUES" title="The principles behind every decision we make." titleClass="mt-g6 max-w-[620px]" />
        <div className="mt-5 grid grid-cols-4 gap-gc tab:mt-[15px] tab:grid-cols-2 mob:grid-cols-1">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.08}
              className="flex flex-col items-start justify-start gap-g9 rounded-rc border border-line bg-bg p-g9"
            >
              <img src={v.icon} alt="" width="24" height="24" className="h-6 w-6 object-contain" />
              <div className="flex flex-col items-start justify-start gap-g6">
                <div className="text-h5 font-semibold leading-[120%]">{v.title}</div>
                <div className="text-copy">{v.text}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <AboutHero />
      <LogoMarquee />
      <Story />
      <Mission />
      <Values />
      <Faq />
      <Cta />
    </>
  )
}
