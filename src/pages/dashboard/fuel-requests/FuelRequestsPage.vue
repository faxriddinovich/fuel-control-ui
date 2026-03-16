<script setup>
import FuelRequestsFilterComponent from '@/pages/dashboard/fuel-requests/components/FuelRequestsFilterComponent.vue'
import FuelRequestsTableComponent from '@/pages/dashboard/fuel-requests/components/FuelRequestsTableComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useFuelRequests from '@/stores/fuel-requests.pinia.js'

const route = useRoute()

const fuelRequestStore = useFuelRequests()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    fuelRequestStore.getRequestList({
      search: getQueries('search') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <FuelRequestsFilterComponent />
  <FuelRequestsTableComponent />
</template>

<style scoped></style>
