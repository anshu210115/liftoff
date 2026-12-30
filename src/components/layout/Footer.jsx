import Brand from './Brand'
import NavItem from './NavItem'
import HoverText from '../ui/HoverText'
import Reveal from '../ui/Reveal'
import { brand } from '../../assets'
import { footerPages, socialLinks } from '../../data/nav'

const heading = 'text-body-l font-medium text-white'

export default function Footer() {
  return (
    <footer className="bg-primary pb-[30px] pt-16">
      <div className="container-l">
        <div className="flex items-start justify-between gap-g12 mob:flex-col mob:justify-start">
          <Reveal className="flex w-full max-w-[394px] flex-col items-start justify-start gap-g7">
            <Brand light />
            <div className="text-light">
              Liftoff is a premium template designed for SaaS start-up&apos;s, AI tools and modern software businesses.
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-[120px] mob:w-full mob:justify-between">
            <Reveal delay={0.08} className="flex flex-col items-start gap-g9">
              <div className={heading}>Pages</div>
              <div className="flex flex-col items-start gap-g6">
                {footerPages.map((link) => (
                  <NavItem key={link.to} {...link} light />
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.16} className="flex flex-col items-start gap-g9">
              <div className={heading}>Social</div>
              <div className="flex flex-col items-start gap-g6">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="group flex h-6 flex-col overflow-clip whitespace-nowrap text-body leading-[1.4] text-light xs:h-5"
                  >
                    <HoverText text={link.label} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-5 flex translate-y-10 items-start justify-center overflow-clip tab:mt-10 tab:translate-y-0">
          <img src={brand.footerWordmark} alt="" className="h-[295px] w-full object-contain tab:h-auto" />
        </div>

        <div className="relative z-[1] flex items-center justify-between gap-g4 mob:flex-col mob:text-center">
          <div className="text-light">
            Design by{' '}
            <a href="https://pixcutstudio.com/" target="_blank" rel="noreferrer" className="font-medium text-white hover:underline">
              Pixcut Studio LLC
            </a>
          </div>
          <div className="text-light">Copyright @Liftoff All Rights Reserved</div>
          <div className="text-light">
            Powered by{' '}
            <a href="https://webflow.com/" target="_blank" rel="noreferrer" className="font-medium text-white hover:underline">
              Webflow
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
