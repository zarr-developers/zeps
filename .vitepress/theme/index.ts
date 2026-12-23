import type { Theme } from 'vitepress'
import ZarrTheme from '@zarr-developers/vitepress-theme/theme'
import MeetingList from './MeetingList.vue'
import ZepList from './ZepList.vue'

export default {
  extends: ZarrTheme,
  enhanceApp({ app }) {
    app.component('MeetingList', MeetingList)
    app.component('ZepList', ZepList)
  },
} satisfies Theme
