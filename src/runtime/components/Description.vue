<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import type theme from '#build/ui/description'
import type { ComponentConfig } from '../types/tv'
import { useSlots } from 'vue'
import { flattedChildren } from '../utils/vnode'

type Description = ComponentConfig<typeof theme, AppConfig, 'description'>

export interface DescriptionProps {
  border?: boolean
  column?: number
  direction?: 'horizontal' | 'vertical'
  title?: string
  extra?: string
  labelWidth?: number
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<DescriptionProps>(), {
  border: false,
  column: 3,
  direction: 'horizontal',
  title: '',
  extra: '',
  labelWidth: 100
})

const slots = useSlots()

const getRows = () => {
  if (!slots.default) return []
  // Flatten children and filter out only UDescriptionItem components safely
  const rawChildren = flattedChildren(slots.default())
  const flattenedChildren = rawChildren.filter(
    (child: any) =>
      (child?.type?.name === 'UDescriptionItem')
  )
  console.log('flattenedChildren', flattenedChildren)
  return flattenedChildren
}
</script>

<template>
  <!-- root -->
  <div>
    <!-- header -->
    <div
      v-if="title || extra || $slots.title || $slots.extra"
    >
      <!-- title -->
      <div>
        <slot name="title">
          {{ title }}
        </slot>
      </div>
      <!-- extra -->
      <div>
        <slot name="extra">
          {{ extra }}
        </slot>
      </div>
    </div>

    <!-- body -->
    <div>
      <!-- table styled as table and bordered -->
      <table>
        <tbody>
          <template v-for="(row, _index) in getRows()" :key="_index" />
        </tbody>
      </table>
    </div>
  </div>
</template>
