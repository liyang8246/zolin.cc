<script lang="ts" setup>
const { data: jots } = await useFetch('/api/jots', { default: () => [] })

useSeoMeta({
  title: 'Zolin | Jots',
  description: '这里是随手记录, 分享简短的想法和见解',
})
</script>

<template>
  <div class="pt-8 md:pt-32">
    <h1 class="hidden">
      随手记录
    </h1>
    <div class="flex flex-col items-center gap-4 max-w-2xl mx-auto">
      <NuxtLink
        v-for="j in jots"
        :key="j.hash"
        :to="`/p/${j.hash}`"
        class="flex justify-between w-full hover:brightness-130 cursor-pointer"
      >
        <span class="text-sm md:text-xl">
          {{ j.title }}
        </span>
        <div class="hidden lg:flex items-center gap-2 text-sm text-secondary-content">
          <span v-if="j.tags?.length"> # </span>
          <span
            v-for="tag in j.tags"
            :key="tag"
          > {{ tag }} </span>
          <span v-if="j.tags?.length"> | </span>
          <span class="font-mono">{{ j.date.slice(0, 10) }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
