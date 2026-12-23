<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import type { Status } from '../zeps'
import { data } from '../zeps.data'

const props = defineProps<{ status: Status }>()
const { site } = useData()
const zeps = data.zeps.filter((zep) => zep.status === props.status)
const href = (link: string) => withBase(link) + (site.value.cleanUrls ? '' : '.html')
</script>

<template>
  <table>
    <thead>
      <tr><th>ZEP</th><th>Title</th><th>Type</th></tr>
    </thead>
    <tbody>
      <tr v-for="zep in zeps" :key="zep.number">
        <td>{{ zep.number }}</td>
        <td><a :href="href(zep.link)">{{ zep.title }}</a></td>
        <td>{{ zep.type }}</td>
      </tr>
    </tbody>
  </table>
</template>
