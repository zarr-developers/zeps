// The ZEPs and meeting notes, read from the directory tree. The sidebar and
// the <ZepList> tables are built from this, so adding a ZEP or moving it to
// another status directory needs no website changes.

import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

export const root = path.resolve(__dirname, '..')

/** The status directories, in the order they are listed. */
export const STATUSES = ['active', 'accepted', 'draft', 'superseded'] as const
export type Status = (typeof STATUSES)[number]

export interface Zep {
  number: number
  title: string
  type: string
  status: Status
  link: string
}

export function listZeps(status: Status): Zep[] {
  return readdirSync(path.join(root, status))
    .filter((file) => /^ZEP\d+\.md$/.test(file))
    .sort()
    .map((file) => {
      const name = file.replace(/\.md$/, '')
      const number = Number(name.slice(3))
      const src = readFileSync(path.join(root, status, file), 'utf8')
        .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '') // front matter
      // "# ZEP 2 - Sharding codec" → "Sharding codec"
      const heading = src.match(/^#\s+(.+)$/m)?.[1].trim() ?? name
      return {
        number,
        title: heading.replace(/^ZEP\s*\d+\s*[-–—:]\s*/i, ''),
        type: src.match(/^Type:\s*(.+)$/m)?.[1].trim() ?? '',
        status,
        link: `/${status}/${name}`,
      }
    })
}

/** Years with meeting notes, latest first, each with its dates, latest first. */
export function listMeetings(): { year: string; dates: string[] }[] {
  const dir = path.join(root, 'meetings')
  return readdirSync(dir)
    .filter((name) => /^\d{4}$/.test(name))
    .sort()
    .reverse()
    .map((year) => ({
      year,
      dates: readdirSync(path.join(dir, year))
        .filter((file) => /^\d{4}-\d{2}-\d{2}\.md$/.test(file))
        .map((file) => file.replace(/\.md$/, ''))
        .sort()
        .reverse(),
    }))
}
