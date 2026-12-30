import Hero from '../sections/Hero'
import LogoMarquee from '../sections/LogoMarquee'
import Features from '../sections/Features'
import Product from '../sections/Product'
import Steps from '../sections/Steps'
import Testimonials from '../sections/Testimonials'
import Integration from '../sections/Integration'
import Pricing from '../sections/Pricing'
import Faq from '../sections/Faq'
import Cta from '../sections/Cta'

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <Features />
      <Product />
      <Steps />
      <Testimonials />
      <Integration />
      <Pricing />
      <Faq />
      <Cta />
    </>
  )
}
