<script setup>
import TripSheetsFilterComponent from '@/pages/dashboard/trip-sheets/components/TripSheetsFilterComponent.vue'
import TripSheetsTableComponent from '@/pages/dashboard/trip-sheets/components/TripSheetsTableComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useTrip from '@/stores/trip.pinia.js'

const route = useRoute()

const tripStore = useTrip()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    tripStore.getTripList({
      search: getQueries('search') || null,
      status: getQueries('status') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <TripSheetsFilterComponent />
  <TripSheetsTableComponent />
</template>

<style scoped></style>
