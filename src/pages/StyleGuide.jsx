import UtilityHero from '../components/ui/UtilityHero'
import Button from '../components/ui/Button'

const colors = [
  ['#503fe9', 'bg-primary', true],
  ['#07030f', 'bg-dark'],
  ['#606266', 'bg-copy'],
  ['#f4e4fe', 'bg-pale'],
  ['#dfdefd', 'bg-lavender'],
  ['#f3f0fb', 'bg-cloud border border-line', true],
  ['#fcfaff', 'bg-bg border border-line', true],
  ['#ffffff', 'bg-white border border-line', true],
]

const headings = [
  ['h1', 'Heading 01', '58px'],
  ['h2', 'Heading 02', '48px'],
  ['h3', 'Heading 03', '38px'],
  ['h4', 'Heading 04', '32px'],
  ['h5', 'Heading 05', '24px'],
  ['h6', 'Heading 06', '20px'],
]

const texts = [
  ['text-body-l', 'Body Text L', '18px'],
  ['', 'Body Text', '16px'],
  ['text-body-s', 'Body Text S', '14px'],
]

const bullets = [
  'Clean and modern design.',
  'Flexible layout options.',
  'Easy content customization.',
  'Consistent design elements.',
  'Built for a seamless experience.',
]
const steps = ['Start with a clear vision.', 'Customize your website.', 'Organize your content.', 'Refine your design.', 'Publish and grow online.']

function StyleBlock({ title, children }) {
  return (
    <div>
      <div className="mb-sc rounded-rc bg-primary p-5 xs:p-3">
        <div className="inline-block text-h3 font-semibold leading-[110%] text-white">{title}</div>
      </div>
      {children}
    </div>
  )
}

export default function StyleGuide() {
  return (
    <>
      <UtilityHero title="Style Guide">
        This style guide defines the core design elements and reusable components used throughout the template.
      </UtilityHero>
      <section className="pb-sm">
        <div className="container-l">
          <div className="flex flex-col gap-sm xl:gap-[170px] tab:gap-[100px] mob:gap-20 xs:gap-[60px]">
            <StyleBlock title="Color">
              <div className="grid grid-cols-4 gap-g5 tab:grid-cols-3 mob:grid-cols-2 xs:grid-cols-1">
                {colors.map(([code, bg, dark]) => (
                  <div key={code} className={`flex h-[295px] items-end justify-start rounded-rc p-5 tab:h-[200px] tab:rounded-[10px] xs:h-[150px] ${bg}`}>
                    <div className={`flex items-center justify-center rounded-r1 px-[10px] py-[7px] ${dark ? 'bg-black text-white' : 'bg-white'}`}>
                      <div className="uppercase">{code}</div>
                    </div>
                  </div>
                ))}
              </div>
            </StyleBlock>

            <StyleBlock title="Heading">
              <div className="flex flex-col items-start justify-start gap-g12">
                {headings.map(([Tag, label, size]) => (
                  <div key={label} className="flex w-full items-center justify-between gap-5">
                    <Tag>{label}</Tag>
                    <div>{size}</div>
                  </div>
                ))}
                {texts.map(([cls, label, size]) => (
                  <div key={label} className="flex w-full items-center justify-between gap-5">
                    <p className={cls}>{label}</p>
                    <div>{size}</div>
                  </div>
                ))}
                <div className="grid w-full grid-cols-2 gap-g12 mob:grid-cols-1">
                  <ul role="list" className="!gap-g5">
                    {bullets.map((b) => (
                      <li key={b}>
                        <div>{b}</div>
                      </li>
                    ))}
                  </ul>
                  <ul role="list" className="!mb-0 !list-decimal !gap-g5 !pl-5">
                    {steps.map((s) => (
                      <li key={s}>
                        <div>{s}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StyleBlock>

            <StyleBlock title="Spacing">
              <div className="w-full max-w-[500px]">
                <div className="text-copy">
                  A consistent spacing system designed to maintain balance, alignment, and visual consistency throughout the website.
                  <br />
                  <br />
                  Gap: 2px – 60px
                  <br />
                  <br />
                  Common Spacing: 64px
                  <br />
                  <br />
                  Responsive Spacing: 64px / 50px / 40px
                </div>
              </div>
            </StyleBlock>

            <StyleBlock title="Button">
              <div className="flex items-center justify-start gap-5 mob:flex-col mob:items-start mob:gap-[15px]">
                <Button to="/style-guide">Button 01</Button>
                <Button to="/style-guide" variant="secondary">
                  Button 02
                </Button>
              </div>
            </StyleBlock>
          </div>
        </div>
      </section>
    </>
  )
}
