<script setup>
import { formatPhoneNumber } from '@/composables/index.js'

const props = defineProps({
  phone: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:phone'])

const onInput = (e) => {
  const value = formatPhoneNumber(e)
  emit('update:phone', value)
}
</script>

<template>
  <a-input :value="phone" :maxlength="12" placeholder="00 000 00 00" @input="onInput">
    <template #prefix>+998</template>
  </a-input>
</template>
