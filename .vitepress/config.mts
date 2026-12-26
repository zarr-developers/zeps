import type { HeadConfig } from 'vitepress'
import { defineConfig } from 'vitepress'
import { zarrConfig } from '@zarr-developers/vitepress-theme/config'
import { writeRedirects } from './redirects'
import { zepsSidebar } from './sidebar'

const url = 'https://zarr.dev/zeps/'

// GitHub Pages serves the site under zarr.dev/zeps/. Read the Docs serves the
// pull request previews under a path of its own, and without clean URLs.
const rtdUrl = process.env.READTHEDOCS_CANONICAL_URL
const base = rtdUrl ? new URL(rtdUrl).pathname : '/zeps/'

const shared = zarrConfig({
  // Not one of the theme's SITES yet, so its links to zarr.dev come out
  // absolute, as needed, and the URLs of this site are filled in below.
  site: 'zeps' as 'zarr.dev',
  title: 'Zarr Enhancement Proposals',
  description: 'Zarr Enhancement Proposals (ZEPs): the community feedback process for changes to the Zarr specification.',
  repo: 'zarr-developers/zeps',
})
shared.head = shared.head!.map((tag): HeadConfig =>
  tag[1].property === 'og:url' ? ['meta', { property: 'og:url', content: url }] : tag)
for (const menu of shared.themeConfig!.nav!) {
  if (!('items' in menu)) continue
  for (const item of menu.items) {
    if (!('link' in item) || item.link !== url) continue
    // Highlight the entry of this site on all of its pages.
    Object.assign(item, { link: '/', activeMatch: '^/' })
    menu.activeMatch = '^/'
  }
}

export default defineConfig({
  extends: shared,
  base,
  cleanUrls: !rtdUrl,
  sitemap: { hostname: url },
  srcExclude: ['README.md'],
  markdown: {
    // Same heading anchors as on GitHub and the former Jekyll site, so that
    // existing deep links keep working.
    anchor: {
      slugify: (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-'),
    },
    // Would swallow text in braces.
    attrs: { disable: true },
    config(md) {
      // ZEPs and meeting notes are plain markdown, not Vue templates: render
      // `{{ }}` and friends literally.
      const render = md.render.bind(md)
      md.render = (src, env) => {
        const html = render(src, env)
        return /ZEP\d+\.md$|\d{4}-\d{2}-\d{2}\.md$/.test(env?.path ?? '') ? `<div v-pre>\n${html}</div>\n` : html
      }
    },
  },
  transformPageData(page) {
    // Front matter from the former Jekyll site, still used in open pull requests.
    if (page.frontmatter.layout === 'default') delete page.frontmatter.layout
  },
  buildEnd: writeRedirects,
  themeConfig: {
    siteTitle: 'Zarr ZEPs',
    sidebar: zepsSidebar(),
    footer: {
      message:
        'ZEPs are released under <a href="https://github.com/zarr-developers/zeps/blob/main/LICENSE">CC0 1.0</a>.',
    },
  },
})
