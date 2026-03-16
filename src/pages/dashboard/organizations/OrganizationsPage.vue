<script setup>
import OrganizationsFilterComponent from '@/pages/dashboard/organizations/components/OrganizationsFilterComponent.vue'
import OrganizationsTableComponent from '@/pages/dashboard/organizations/components/OrganizationsTableComponent.vue'
import { useRoute } from 'vue-router'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue'
import useOrgs from '@/stores/org.pinia.js'

const route = useRoute()
const orgStore = useOrgs()

const { getQueries } = useQueryParams()

watch(
  () => route.query,
  () => {
    orgStore.getOrgList({
      search: getQueries('search') || null,
    })
  },
  { immediate: true },
)
</script>

<template>
  <OrganizationsFilterComponent />
  <OrganizationsTableComponent />
</template>

<style scoped></style>
