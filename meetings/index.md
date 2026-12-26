---
description: Information about bi-weekly ZEP meetings
---

<script setup>
import { onMounted, ref } from 'vue'

const timeZone = ref('Europe/Berlin')
onMounted(() => {
  timeZone.value = Intl.DateTimeFormat().resolvedOptions().timeZone
})
</script>

# ZEP Meetings

Agenda, joining instructions and meeting notes for bi-weekly ZEP meetings.

- [Join here](https://openmicroscopy-org.zoom.us/j/82447735305?pwd=U3VXTnZBSk84T1BRNjZxaXFnZVQvZz09)
- [Agenda for the upcoming meeting](https://hackmd.io/ZilORe8AQvyqH6ArqDw0Cg?view)
- Meeting notes: [2024](./2024/), [2023](./2023/), [2022](./2022/)

## Calendar

<iframe
  :src="`https://calendar.google.com/calendar/embed?src=c_ba2k79i3u0lkf49vo0jre27j14%40group.calendar.google.com&ctz=${encodeURIComponent(timeZone)}`"
  title="Zarr community calendar"
  style="border: 0; width: 100%; height: 600px"
></iframe>

Download the [.ics](https://calendar.google.com/calendar/ical/c_ba2k79i3u0lkf49vo0jre27j14%40group.calendar.google.com/public/basic.ics) file and add it to your calendar so you won't miss any of our
meetings!
