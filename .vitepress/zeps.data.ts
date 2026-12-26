import { listMeetings, listZeps, STATUSES } from './zeps'

const load = () => ({ zeps: STATUSES.flatMap(listZeps), meetings: listMeetings() })

declare const data: ReturnType<typeof load>
export { data }

export default {
  watch: ['../*/ZEP*.md', '../meetings/*/*.md'],
  load,
}
