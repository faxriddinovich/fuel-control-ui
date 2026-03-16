<script setup>
import CarsFilterComponent from '@/pages/dashboard/drivers/cars/components/CarsFilterComponent.vue'
import CarsTableComponent from '@/pages/dashboard/drivers/cars/components/CarsTableComponent.vue'
import { useRoute } from 'vue-router'
import useUsers from '@/stores/users.pinia.js'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'

const route = useRoute()
const usersStore = useUsers()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    usersStore.getCarList(
      {
        search: getQueries('search') || null,
      },
      route.params.id,
    )
  },
  { immediate: true },
)
</script>

<template>
  <CarsFilterComponent />
  <CarsTableComponent />
</template>

<style scoped></style>
