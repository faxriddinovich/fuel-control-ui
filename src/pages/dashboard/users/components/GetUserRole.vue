<script setup>
import { computed } from 'vue'

const props = defineProps({
  role: {
    type: String,
    required: true,
    default: undefined,
  },
})

const roleColor = computed(() => {
  const role = props.role?.toUpperCase()
  const colors = {
    ADMIN: 'blue',
    DRIVER: 'green',
    CHIEF: 'purple',
    OPERATOR: 'cyan',
    AUTODROME: 'orange',
  }
  return colors[role] || 'default'
})

const capitalizedRole = computed(() => {
  return props.role?.charAt(0).toUpperCase() + props.role?.slice(1).toLowerCase()
})


</script>

<template>
  <a-tag :color="roleColor">{{ capitalizedRole }}</a-tag>
</template>
