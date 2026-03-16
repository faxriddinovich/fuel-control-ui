<script setup>
import useAuth from '@/stores/auth.pinia.js'
import MenuComponentList from '@/components/aside/MenuComponentList.vue'

const authStore = useAuth()
</script>

<template>
  <a-row
    v-if="authStore.loadingMe || authStore.loading"
    :gutter="[0, 12]"
  >
    <a-col
      :span="24"
      v-for="n in 12"
      :key="n">
      <a-skeleton-button active />
    </a-col>
  </a-row>
  <menu-component-list v-else />
</template>
