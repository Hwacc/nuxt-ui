<script setup lang="ts">
const attrs = reactive({
  size: [],
  position: []
})
</script>

<template>
  <Navbar />
  <UDescription>
    <UDescriptionItem>item 1</UDescriptionItem>
    <UDescriptionItem>item 2</UDescriptionItem>
    <UDescriptionItem>item 3</UDescriptionItem>
  </UDescription>
</template>
