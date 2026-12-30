// Two stacked copies of the text, split into characters. Inside a `group` with a
// one-line clipped container, hovering slides every character up by one line.
export default function HoverText({ text }) {
  const row = (hidden) => (
    <span className="split-row" aria-hidden={hidden || undefined}>
      {[...text].map((char, i) => (
        <span key={i} className="split-char" style={{ '--i': i }}>
          {char}
        </span>
      ))}
    </span>
  )

  return (
    <>
      {row(false)}
      {row(true)}
    </>
  )
}
