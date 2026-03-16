<script setup>
import OrgCarsFilterComponent from '@/pages/dashboard/org-cars/components/OrgCarsFilterComponent.vue'
import OrgCarsTableComponent from '@/pages/dashboard/org-cars/components/OrgCarsTableComponent.vue'
import { useRoute } from 'vue-router'
import useUsers from '@/stores/users.pinia.js'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useCars from '@/stores/cars.pinia.js'

const route = useRoute()
const carsStore = useCars()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    carsStore.getOrgCarList({
      search: getQueries('search') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <OrgCarsFilterComponent />
  <OrgCarsTableComponent />
</template>

<style scoped></style>
