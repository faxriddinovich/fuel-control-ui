<script setup>
import MainPageHeaderComponent from '@/pages/dashboard/main/components/MainPageHeaderComponent.vue'
import ReportsComponent from '@/pages/dashboard/main/components/ReportsComponent.vue'
import { onMounted } from 'vue'
import { useCore } from '@/stores/core.pinia.js'

const core = useCore()
onMounted(() => {
  core.getReports()
})
</script>

<template>
  <MainPageHeaderComponent />
  <ReportsComponent />
</template>

<style scoped></style>
