<script setup>
import { ref } from 'vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { debounce } from '@/utils/debounce.js'

const { setQueries, getQueries } = useQueryParams()

const searchValue = ref(getQueries('search') || undefined)

const onInput = (event) => {
  debounce(
    'search-requests',
    () => setQueries({ search: event.target.value || null }, { saveHistory: false }),
    500,
  )
}
</script>

<template>
  <a-card class="mb-3">
    <a-row :gutter="[12, 12]" align="center" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="8">
        <h5 class="text-xl">Raportlar</h5>
      </a-col>
      <a-col :xs="12" :sm="16" class="!flex justify-end gap-2">
        <a-input
          v-model:value="searchValue"
          allowClear
          placeholder="Qidirish"
          @input="onInput"
          class="hidden! md:flex! max-w-xs w-full mr-2"
        />
      </a-col>
    </a-row>
  </a-card>
</template>

<style lang="scss" scoped></style>
