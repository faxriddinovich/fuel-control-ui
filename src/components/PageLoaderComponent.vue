<script setup>
import PageLoader from '@/assets/lottie/PageLoader.json'
import { Vue3Lottie } from 'vue3-lottie'
import { computed } from 'vue'

const props = defineProps({
  loading: Boolean,
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['small', 'default', 'large'].includes(value),
  },
})
const loaderSize = computed(() => {
  if (props.size === 'default') {
    return 80
  } else if (props.size === 'large') {
    return 100
  } else if (props.size === 'small') {
    return 50
  }
  return 80
})
</script>

<template>
  <div class="rounded-lg overflow-hidden">
    <a-spin :spinning="loading" size="large">
      <template #indicator>
        <vue3-lottie
          :animation-data="PageLoader"
          :width="loaderSize"
          :height="loaderSize"
          :auto-play="true"
        />
      </template>
      <slot />
    </a-spin>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/variable' as *;

.loading-mask {
  background: rgb($muted, 0.5);
}
</style>
