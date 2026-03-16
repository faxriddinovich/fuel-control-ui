<script setup>
import { onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
onBeforeMount(() => {
  const user = localStorage.getItem('user')

  const currentRoute = router.currentRoute

  if (!user && !currentRoute?.path?.includes('login')) {
    return router.replace({ name: 'LoginPage' })
  }
})
</script>

<template>
  <slot />
</template>
