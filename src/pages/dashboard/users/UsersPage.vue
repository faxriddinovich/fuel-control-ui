<script setup>
import UsersFilterComponent from '@/pages/dashboard/users/components/UsersFilterComponent.vue'
import UsersTableComponent from '@/pages/dashboard/users/components/UsersTableComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useUsers from '@/stores/users.pinia.js'

const route = useRoute()

const usersStore = useUsers()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    usersStore.getUserList({
      search: getQueries('search') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <UsersFilterComponent />
  <UsersTableComponent />
</template>

<style scoped></style>
