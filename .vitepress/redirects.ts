// Writes a redirect page for each `redirect_from` in a page's front matter, so
// that links to a ZEP keep working after it moves to another status directory:
//
//   redirect_from: /draft/ZEP0001

import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createContentLoader, type SiteConfig } from 'vitepress'

const html = (to: string) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting…</title>
  <link rel="canonical" href="${to}">
  <meta name="robots" content="noindex">
  <script>location.replace("${to}" + location.hash)</script>
  <meta http-equiv="refresh" content="0; url=${to}">
</head>
<body>
  <p>Redirecting to <a href="${to}">${to}</a>…</p>
</body>
</html>
`

export async function writeRedirects({ outDir, site }: SiteConfig) {
  const pages = await createContentLoader('**/*.md').load()
  for (const { url, frontmatter } of pages) {
    for (const from of [frontmatter.redirect_from ?? []].flat() as string[]) {
      // Like VitePress's own pages: /a/ → a/index.html, /a/b or /a/b.html → a/b.html.
      const file = path.join(outDir, from.endsWith('/') ? `${from}index.html` : `${from.replace(/\.html$/, '')}.html`)
      if (existsSync(file)) throw new Error(`redirect_from ${from} in ${url} collides with an existing page`)
      await mkdir(path.dirname(file), { recursive: true })
      await writeFile(file, html(site.base.replace(/\/$/, '') + url))
    }
  }
}
