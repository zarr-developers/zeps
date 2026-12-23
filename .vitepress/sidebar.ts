import type { DefaultTheme } from 'vitepress'
import { listMeetings, listZeps, STATUSES } from './zeps'

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1)

export function zepsSidebar(): DefaultTheme.SidebarItem[] {
  return [
    { text: 'Overview', link: '/' },
    { text: 'Template and instructions', link: '/template/template' },
    ...STATUSES.map((status) => ({
      text: `${capitalize(status)} ZEPs`,
      link: `/${status}/`,
      collapsed: false,
      items: listZeps(status).map(({ number, title, link }) => ({
        text: `ZEP ${number}: ${title}`,
        link,
      })),
    })),
    {
      text: 'ZEP meetings',
      link: '/meetings/',
      collapsed: true,
      items: listMeetings().map(({ year, dates }) => ({
        text: year,
        link: `/meetings/${year}/`,
        collapsed: true,
        items: dates.map((date) => ({ text: date, link: `/meetings/${year}/${date}` })),
      })),
    },
    { text: 'Join the community', link: '/join-community/' },
  ]
}
