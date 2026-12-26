import { allZeps, listMeetings } from './zeps'

const load = () => ({ zeps: allZeps(), meetings: listMeetings() })

declare const data: ReturnType<typeof load>
export { data }

export default {
  watch: ['../*/ZEP*.md', '../_zarr-specs/zeps/ZEP*.md', '../meetings/*/*.md'],
  load,
}
