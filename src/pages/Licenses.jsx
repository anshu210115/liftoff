import UtilityHero from '../components/ui/UtilityHero'

const heading = '!text-h3 !font-medium !leading-[110%]'

function LicenseLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-medium text-dark transition-colors duration-[400ms] hover:text-primary">
      {children}
    </a>
  )
}

function FontBlock({ title, text, links }) {
  return (
    <div className="flex w-full max-w-[600px] flex-col items-start justify-start gap-g8">
      <h2 className={heading}>{title}</h2>
      <p>{text}</p>
      {links.map(([label, href]) => (
        <LicenseLink key={href} href={href}>
          {label}
        </LicenseLink>
      ))}
    </div>
  )
}

export default function Licenses() {
  return (
    <>
      <UtilityHero title="Licenses">
        All graphical assets in this template are licensed for personal and commercial use. If you’d like to use a specific asset, please check the license below.
      </UtilityHero>
      <section className="pb-sm">
        <div className="container-l">
          <div className="flex flex-col gap-sm">
            <div className="grid grid-cols-2 gap-g12 tab:grid-cols-1 tab:gap-sm">
              <div className="flex w-full max-w-[600px] flex-col justify-between gap-g12 mob:gap-[100px]">
                <div className="flex flex-col gap-g8">
                  <div>
                    <h2 className={heading}>Visual Assets</h2>
                  </div>
                  <div>
                    <p>
                      All visual assets included in this template are sourced from trusted platforms and licensed for personal and commercial use.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-g8">
                  <div className="flex flex-col items-start justify-start gap-g8">
                    <div className="text-copy">
                      Images collection from: <LicenseLink href="https://unsplash.com/license?">Unsplash</LicenseLink>
                    </div>
                    <div className="text-copy">
                      Images collection from: <LicenseLink href="https://www.magnific.com/legal/terms-of-use">Freepik</LicenseLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full max-w-[600px] flex-col items-start justify-start gap-g8">
                <div>
                  <h2 className={heading}>Iconography</h2>
                </div>
                <div>
                  <p>
                    Iconography was sourced from{' '}
                    <LicenseLink href="https://github.com/tabler/tabler-icons/blob/main/LICENSE">Tabler icons</LicenseLink> Which is
                    available under a MIT license.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-g12 tab:grid-cols-1">
              <FontBlock
                title="Videos"
                text="All videos used in this template are sourced from Pexels and are free to use under the Pexels License. Please refer to the license below for usage terms and conditions."
                links={[['View License', 'https://www.pexels.com/license/']]}
              />
              <FontBlock
                title="Placeholder Logos"
                text="The logos used in this template are placeholders for demonstration purposes only. They do not represent real companies or imply any affiliation with actual brands."
                links={[['View License', 'https://logoipsum.com/']]}
              />
            </div>
            <div className="grid grid-cols-2 gap-g12 tab:grid-cols-1">
              <FontBlock
                title="Inter Display"
                text="Inter Display is a modern sans-serif typeface designed by Rasmus Andersson. It is licensed under the SIL Open Font License 1.1, allowing free personal and commercial use."
                links={[
                  ['View License', 'https://github.com/rsms/inter/blob/master/LICENSE.txt'],
                  ['View Source', 'https://github.com/rsms/inter'],
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
