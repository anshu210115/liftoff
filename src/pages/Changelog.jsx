import UtilityHero from '../components/ui/UtilityHero'

const changes = [
  'Initial release of the Softra Webflow Template.',
  'Modern and responsive design for SaaS and AI startups.',
  'Complete homepage, pricing, features, blog, and contact pages.',
  'Customizable components and reusable sections.',
  'Smooth interactions and animations.',
  'Style Guide, Licenses, and Instructions pages.',
  'Responsive layouts for desktop, tablet, and mobile devices.',
]

export default function Changelog() {
  return (
    <>
      <UtilityHero title="Changelog">
        The Changelog page keeps track of all template updates, improvements, fixes, and newly added features.
      </UtilityHero>
      <section className="pb-sm">
        <div className="container-l">
          <div className="flex flex-col gap-10 tab:gap-[15px]">
            <div className="mx-auto flex w-full max-w-[800px] flex-col items-start justify-start gap-g8 rounded-rc bg-primary p-10 text-white shadow-[6px_6px_13px_#0000004d] mob:px-5 xs:px-[15px] xs:py-[30px]">
              <div className="text-h3 font-medium leading-[110%]">Version 1.0.0 — Initial Release</div>
              <div className="flex flex-col items-start justify-start gap-[10px]">
                <div>New feature release December 2026</div>
              </div>
              <div className="flex flex-col items-start justify-start gap-[10px]">
                <ul role="list" className="!gap-g5 !text-white">
                  {changes.map((c) => (
                    <li key={c}>
                      <div>{c}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
