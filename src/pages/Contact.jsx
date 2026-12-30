import { useState } from 'react'
import Tag from '../components/ui/Tag'
import Reveal from '../components/ui/Reveal'
import { HeroTitle, HeroPara } from '../components/ui/SplitText'
import Faq from '../sections/Faq'
import Cta from '../sections/Cta'
import { icons } from '../assets'

const info = [
  { icon: icons.letter, label: 'Support', text: 'support@liftoff.com', href: 'mailto:support@liftoff.com' },
  { icon: icons.phone, label: 'Phone', text: '+1 (555) 123-4567', href: 'tel:+1(555)123-4567' },
  { icon: icons.map, label: 'Office', text: 'New York, United States', href: 'https://maps.app.goo.gl/rouX9ZK3vbwddgnQ9', external: true },
]

const fields = [
  { id: 'Full-Name', label: 'Full Name', placeholder: 'Ralph Edwards', type: 'text' },
  { id: 'Contact-Email', label: 'Email Address', placeholder: 'ralph@company.com', type: 'email' },
  { id: 'Company-Name', label: 'Company Name', placeholder: 'Acme Inc.', type: 'text' },
]

function ContactForm() {
  const [sent, setSent] = useState(false)

  // The message takes the form's place in the same grid cell, so the panel and everything below it stay put.
  return (
    <div className="grid w-full items-center">
      <form
        className={`w-full transition-[opacity,transform,visibility] duration-500 ease-glide [grid-area:1/1] ${
          sent ? 'invisible -translate-y-3 opacity-0' : ''
        }`}
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
        }}
      >
        {fields.map((f) => (
          <div key={f.id} className="mb-g9 flex flex-col items-start justify-start gap-g4">
            <label htmlFor={f.id} className="font-medium">
              {f.label}
            </label>
            <input id={f.id} name={f.id} type={f.type} placeholder={f.placeholder} maxLength={256} required className="text-field" />
          </div>
        ))}
        <div className="mb-g9 flex flex-col items-start justify-start gap-g4">
          <label htmlFor="Message" className="font-medium">
            Message
          </label>
          <textarea id="Message" name="Message" placeholder="Tell us about your needs..." maxLength={5000} className="text-field !h-[120px]" />
        </div>
        <input type="submit" value="Send Message" className="submit-button" />
      </form>
      {sent && (
        <Reveal delay={0.25} className="w-full rounded-r1 bg-primary p-5 text-center text-white [grid-area:1/1]">
          Message sent successfully!
        </Reveal>
      )}
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <section className="pb-ss pt-sl">
        <div className="container-l">
          <div className="flex justify-between gap-g12 tab:flex-col tab:items-start tab:justify-start">
            <div className="flex flex-col items-start justify-between tab:gap-[100px] xs:gap-20">
              <div className="w-full max-w-[514px]">
                <Tag>Contact Us</Tag>
                <div className="mb-g7 mt-g6">
                  <HeroTitle>Let&apos;s discuss your business goals</HeroTitle>
                </div>
                <HeroPara as="div" className="text-copy">
                  Our team is ready to answer questions and help you find the right solution.
                </HeroPara>
              </div>
              <div className="flex w-full max-w-[348px] flex-col gap-g7 xs:max-w-none">
                {info.map((item, i) => (
                  <Reveal
                    key={item.label}
                    delay={0.2 + i * 0.08}
                    className="flex items-center justify-start gap-g6 rounded-rc border border-line bg-tint p-g9"
                  >
                    <img src={item.icon} alt="" width="24" height="24" className="h-6 w-6 object-contain" />
                    <div className="flex flex-col items-start justify-start gap-g2">
                      <div className="text-body-l text-copy">{item.label}</div>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        className="transition-colors duration-[400ms] hover:text-copy"
                      >
                        {item.text}
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal
              delay={0.2}
              className="flex w-full max-w-[488px] flex-col items-start justify-between gap-g11 rounded-rc border border-line bg-tint p-g11 tab:max-w-none mob:px-[15px]"
            >
              <div className="text-h6 font-medium leading-[130%]">Send us a message</div>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
      <Faq />
      <Cta />
    </>
  )
}
