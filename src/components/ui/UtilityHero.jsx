export default function UtilityHero({ title, children }) {
  return (
    <section className="pb-sm pt-sl">
      <div className="container-l">
        <div className="flex flex-col items-center justify-start gap-g8 tab:gap-5 mob:gap-[10px]">
          <div className="z-[1] items-center justify-center text-center">
            <h1 className="text-center">{title}</h1>
          </div>
          <div className="w-full max-w-[500px] text-center">
            <p>{children}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
