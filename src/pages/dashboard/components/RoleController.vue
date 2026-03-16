<script setup>
import { onBeforeMount } from 'vue'
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'
import useAuth from '@/stores/auth.pinia.js'
import navigations from '@/router/navigations.js'
import { checkRole } from '@/composables/accessControl.js'

const router = useRouter()
const route = useRoute()

const authStore = useAuth()

onBeforeRouteUpdate((to, from, next) => {
  const hasAccess = checkRole(to.meta?.authorize)
  if (!hasAccess) {
    next(from)
    return
  }
  next()
})

onBeforeMount(() => {
  authStore.getMe(() => {
    if (route.name === 'Dashboard') {
      const user = JSON.parse(localStorage.getItem('user'))
      const firstPage =
        user?.role === 'SUPER_ADMIN'
          ? navigations[0]
          : navigations.find((page) => page.meta?.authorize?.includes(user.role))
      router.push({ name: firstPage?.name })
      console.log("firstPage", firstPage)
    } else {
      const hasAccess = checkRole(route.meta?.authorize)
      if (!hasAccess) router.back()
    }
  })
})
</script>

<template>
  <slot />
</template>
