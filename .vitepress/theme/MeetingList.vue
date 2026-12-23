<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { data } from '../zeps.data'

const props = defineProps<{ year: string }>()
const { site } = useData()
const dates = data.meetings.find(({ year }) => year === props.year)?.dates ?? []
const href = (date: string) =>
  withBase(`/meetings/${props.year}/${date}`) + (site.value.cleanUrls ? '' : '.html')
</script>

<template>
  <ul>
    <li v-for="date in dates" :key="date"><a :href="href(date)">{{ date }}</a></li>
  </ul>
</template>
