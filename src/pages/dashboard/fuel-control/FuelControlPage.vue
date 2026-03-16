<script setup>
import FuelControlFilterComponent from '@/pages/dashboard/fuel-control/components/FuelControlFilterComponent.vue'
import FuelControlTableComponent from '@/pages/dashboard/fuel-control/components/FuelControlTableComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useFuelRequests from '@/stores/fuel-requests.pinia.js'

const route = useRoute()

const fuelStore = useFuelRequests()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    fuelStore.getFuelLog({
      search: getQueries('search') || null
    })
  },
  { immediate: true },
)
</script>

<template>
  <FuelControlFilterComponent />
  <FuelControlTableComponent />
</template>

<style scoped></style>
