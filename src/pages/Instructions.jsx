import UtilityHero from '../components/ui/UtilityHero'

const L = () => <strong>Liftoff</strong>

const guides = [
  {
    title: 'Getting Started',
    body: (
      <>
        Thank you for choosing <L />. This guide will help you customize the template, update content, manage website pages, and
        launch your SaaS or AI startup website with ease.
        <br />
        <br />
        To get started, duplicate the template into your Webflow workspace and publish it to your preferred domain.
      </>
    ),
  },
  {
    title: 'Editing Global Colors',
    body: (
      <>
        <L /> uses Webflow Variables for global color management.
        <br />
        <br />
        1. Open the Variables panel.
        <br />
        2. Select the color variable you want to edit.
        <br />
        3. Update the color value.
        <br />
        4. All connected elements will automatically update across the website.
        <br />
        <br />
        This makes it easy to customize the entire design without editing individual elements.
      </>
    ),
  },
  {
    title: 'Editing Typography',
    body: (
      <>
        To change fonts:
        <br />
        <br />
        1. Open the Style Guide page.
        <br />
        2. Select the text style you want to modify.
        <br />
        3. Update the font family, size, weight, or line height.
        <br />
        4. Changes will automatically apply to all elements using that class.
      </>
    ),
  },
  {
    title: 'Components',
    body: (
      <>
        <L /> includes reusable components such as:
        <br />
        <br />
        1. Header
        <br />
        2. Footer
        <br />
        3. CTA Sections
        <br />
        4. Button
        <br />
        To edit a component:
        <br />
        <br />
        1. Open the Components panel.
        <br />
        2. Select the component instance.
        <br />
        3. Edit the content or detach the instance if you need a unique version.
      </>
    ),
  },
  {
    title: 'CMS Collections',
    body: (
      <>
        This template uses CMS collections for dynamic content.
        <br />
        <br />
        Collections include:
        <br />
        {'\u200d'}
        <br />
        1. Blogs
        <br />
        <br />
        You can add, edit, or remove items directly from the CMS panel.
      </>
    ),
  },
  {
    title: 'GSAP Animations',
    body: (
      <>
        <L /> uses Webflow&apos;s native GSAP integration to create smooth and engaging animations throughout the template.
        <br />
        <br />
        To edit animations:
        <br />
        <br />
        1. Select the animated element.
        <br />
        2. Open the Interactions panel in Webflow Designer.
        <br />
        3. Locate the applied GSAP animation.
        <br />
        4. Adjust settings such as duration, delay, easing, or trigger options according to your needs.
        <br />
        <br />
        If an animated element is removed or renamed, please review its associated interaction settings to ensure all animations
        continue to work properly.
      </>
    ),
  },
  {
    title: 'Images & Icons',
    body: (
      <>
        All images used in this template are for preview purposes only and can be replaced with your own assets.
        <br />
        <br />
        Icons are fully editable and can be customized according to your project requirements.
      </>
    ),
  },
  {
    title: 'Support',
    body: (
      <>
        If you need any help regarding this template, please feel free to contact us.
        <br />
        <br />
        Email:{' '}
        <a href="mailto:pixcutstudiollcwebflow@gmail.com" className="font-medium text-primary hover:underline">
          pixcutstudiollcwebflow@gmail.com
        </a>
      </>
    ),
  },
]

export default function Instructions() {
  return (
    <>
      <UtilityHero title="Instructions">
        A complete guide to customizing the template, managing content, and getting your website ready for launch.
      </UtilityHero>
      <section className="pb-sm">
        <div className="container-l">
          <div className="mx-auto flex w-full max-w-[900px] flex-col items-stretch justify-start gap-[60px]">
            {guides.map((g) => (
              <div key={g.title} className="flex flex-col items-start justify-start gap-g9">
                <div className="text-h3 font-medium leading-[110%]">{g.title}</div>
                <div className="text-copy">{g.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
