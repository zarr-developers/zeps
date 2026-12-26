import { defineConfig } from 'vitepress'
import { zarrConfig } from '@zarr-developers/vitepress-theme/config'
import { writeRedirects } from './redirects'
import { zepsSidebar } from './sidebar'
import { specRewrites, specSrcExclude } from './zeps'

// GitHub Pages serves the site under zarr.dev/zeps/. Read the Docs serves the
// pull request previews under a path of its own, and without clean URLs.
const rtdUrl = process.env.READTHEDOCS_CANONICAL_URL
const base = rtdUrl ? new URL(rtdUrl).pathname : '/zeps/'

export default defineConfig({
  extends: zarrConfig({
    site: 'zeps',
    title: 'Zarr Enhancement Proposals',
    description: 'Zarr Enhancement Proposals (ZEPs): the community feedback process for changes to the Zarr specification.',
    repo: 'zarr-developers/zeps',
  }),
  base,
  cleanUrls: !rtdUrl,
  // The specification ZEPs come from a checkout of zarr-specs; see zeps.ts.
  srcExclude: ['README.md', ...specSrcExclude()],
  rewrites: specRewrites(),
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
    editLink: {
      // Serialized to the browser, so it cannot use imports. Specification ZEPs
      // are edited in zarr-specs (see SPECS_DIR in zeps.ts).
      pattern: ({ filePath }) =>
        filePath.startsWith('_zarr-specs/')
          ? `https://github.com/zarr-developers/zarr-specs/edit/main/${filePath.slice('_zarr-specs/'.length)}`
          : `https://github.com/zarr-developers/zeps/edit/main/${filePath}`,
      text: 'Edit this page on GitHub',
    },
    footer: {
      message:
        'ZEPs are released under <a href="https://github.com/zarr-developers/zeps/blob/main/LICENSE">CC0 1.0</a>.',
    },
  },
})
