<script setup>
import DriversFilterComponent from '@/pages/dashboard/drivers/components/DriversFilterComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useUsers from '@/stores/users.pinia.js'
import DriversTableComponent from '@/pages/dashboard/drivers/components/DriversTableComponent.vue'

const route = useRoute()
const usersStore = useUsers()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    usersStore.getDriverList({
      search: getQueries('search') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <DriversFilterComponent />
  <DriversTableComponent />
</template>

<style scoped></style>
