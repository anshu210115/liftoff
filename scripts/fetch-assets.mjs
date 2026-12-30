// Downloads every image, video and font used by launchly-saas.webflow.io into /public.
// Usage: npm run fetch-assets
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://launchly-saas.webflow.io'
const PAGES = [
  '/', '/about', '/features', '/pricing', '/contact', '/blogs',
  '/blogs/automate-repetitive-tasks-and-save-time', '/instructions',
  '/changelog', '/style-guide', '/licenses', '/401', '/404',
]
const ROOT = path.resolve('public')
const URL_RE = /https:\/\/cdn\.prod\.website-files\.com\/[^"'\s<>,]+?\.(?:svg|png|jpe?g|webp|avif|gif|mp4|webm|ttf|woff2?)/gi

export const localName = (url) => {
  const file = decodeURIComponent(url.split('/').pop().split('%2F').pop())
  return file.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/-+/g, '-')
}

const folderFor = (name) => {
  if (/\.(mp4|webm)$/i.test(name)) return 'videos'
  if (/\.(ttf|woff2?)$/i.test(name)) return 'fonts'
  return 'images'
}

const text = async (url) => (await fetch(url)).text()

const urls = new Set()
for (const p of PAGES) {
  const html = await text(SITE + p)
  for (const m of html.matchAll(URL_RE)) urls.add(m[0].replace(/%2F/g, '/'))
  for (const m of html.matchAll(/href="(https:\/\/cdn\.prod\.website-files\.com\/[^"]+\.css)"/g)) {
    const css = await text(m[1])
    for (const c of css.matchAll(URL_RE)) urls.add(c[0])
  }
}

for (const url of urls) if (/-p-\d+\.\w+$/.test(url)) urls.delete(url)

let ok = 0
for (const url of urls) {
  const name = localName(url)
  const dir = path.join(ROOT, folderFor(name))
  fs.mkdirSync(dir, { recursive: true })
  const dest = path.join(dir, name)
  if (fs.existsSync(dest)) { ok++; continue }
  const res = await fetch(url)
  if (!res.ok) { console.warn('skip', res.status, url); continue }
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
  ok++
}
console.log(`${ok}/${urls.size} assets saved to ${ROOT}`)
