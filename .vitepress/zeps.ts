// The ZEPs and meeting notes, read from the directory tree. The sidebar and
// the <ZepList> tables are built from this, so adding a ZEP or moving it to
// another status directory needs no website changes.
//
// Process ZEPs live in this repository, in a directory per status. Specification
// ZEPs live in the zeps/ folder of zarr-developers/zarr-specs, next to the
// specification they change, with their status in the `Status:` header. The
// website build checks out zarr-specs into SPECS_DIR (`npm run specs:fetch`)
// and publishes those ZEPs under the status directory their header names, so
// that both kinds of ZEP share one URL scheme.

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

export const root = path.resolve(__dirname, '..')

/** Where the zarr-specs checkout lives, relative to the root. */
export const SPECS_DIR = '_zarr-specs'
export const SPECS_REPO = 'zarr-developers/zarr-specs'

/** The status directories, in the order they are listed. */
export const STATUSES = ['active', 'accepted', 'draft', 'superseded'] as const
export type Status = (typeof STATUSES)[number]

/** The status directory for each `Status:` header of a specification ZEP. */
const STATUS_DIRS: Record<string, Status> = {
  draft: 'draft',
  accepted: 'accepted',
  final: 'accepted',
  active: 'active',
  superseded: 'superseded',
}

export interface Zep {
  number: number
  title: string
  type: string
  status: Status
  link: string
  /** The source file, relative to the root. */
  file: string
}

const isZepFile = (file: string) => /^ZEP\d+\.md$/.test(file)

function readZep(file: string, status?: Status): Zep {
  const name = path.basename(file, '.md')
  const src = readFileSync(path.join(root, file), 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '') // front matter
  if (!status) {
    const header = src.match(/^Status:\s*(.+)$/m)?.[1].trim() ?? ''
    status = STATUS_DIRS[header.toLowerCase()]
    if (!status) {
      throw new Error(`${file}: unknown Status "${header}", expected one of ${Object.keys(STATUS_DIRS).join(', ')}`)
    }
  }
  // "# ZEP 2 - Sharding codec" → "Sharding codec"
  const heading = src.match(/^#\s+(.+)$/m)?.[1].trim() ?? name
  return {
    number: Number(name.slice(3)),
    title: heading.replace(/^ZEP\s*\d+\s*[-–—:]\s*/i, ''),
    type: src.match(/^Type:\s*(.+)$/m)?.[1].trim() ?? '',
    status,
    link: `/${status}/${name}`,
    file,
  }
}

/** The specification ZEPs from the zarr-specs checkout. */
export function specZeps(): Zep[] {
  const dir = path.join(root, SPECS_DIR)
  if (!existsSync(dir)) {
    throw new Error(`${SPECS_DIR}/ is missing. Run \`npm run specs:fetch\` to check out ${SPECS_REPO}.`)
  }
  if (!existsSync(path.join(dir, 'zeps'))) {
    throw new Error(`${SPECS_DIR}/ has no zeps/ folder. Is it a checkout of ${SPECS_REPO}?`)
  }
  return readdirSync(path.join(dir, 'zeps'))
    .filter(isZepFile)
    .sort()
    .map((file) => readZep(`${SPECS_DIR}/zeps/${file}`))
}

function localZeps(): Zep[] {
  return STATUSES.flatMap((status) =>
    readdirSync(path.join(root, status))
      .filter(isZepFile)
      .sort()
      .map((file) => readZep(`${status}/${file}`, status)),
  )
}

/** All ZEPs, from both repositories, by number. */
export function allZeps(): Zep[] {
  const zeps = [...localZeps(), ...specZeps()].sort((a, b) => a.number - b.number)
  for (let i = 1; i < zeps.length; i++) {
    if (zeps[i].number === zeps[i - 1].number) {
      throw new Error(`ZEP ${zeps[i].number} exists twice: ${zeps[i - 1].file} and ${zeps[i].file}`)
    }
  }
  return zeps
}

export function listZeps(status: Status): Zep[] {
  return allZeps().filter((zep) => zep.status === status)
}

/** Publishes each specification ZEP under its status directory. */
export function specRewrites(): Record<string, string> {
  return Object.fromEntries(specZeps().map(({ file, link }) => [file, `${link.slice(1)}.md`]))
}

/** Everything in the zarr-specs checkout that is not a ZEP page. */
export function specSrcExclude(): string[] {
  const zeps = new Set(specZeps().map(({ file }) => file))
  const markdown = (readdirSync(path.join(root, SPECS_DIR), { recursive: true }) as string[])
    .map((file) => `${SPECS_DIR}/${file.split(path.sep).join('/')}`)
    .filter((file) => file.endsWith('.md') && !zeps.has(file))
  return markdown.sort()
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
