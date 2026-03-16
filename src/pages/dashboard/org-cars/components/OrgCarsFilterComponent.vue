<script setup>
import { ref } from 'vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { debounce } from '@/utils/debounce.js'

const { setQueries, getQueries } = useQueryParams()
const searchValue = ref(getQueries('search') || undefined)

const onInput = (event) => {
  debounce(
    'search-users',
    () => setQueries({ search: event.target.value || null }, { saveHistory: false }),
    500,
  )
}
</script>

<template>
  <a-card class="mb-3">
    <a-row :gutter="[12, 12]" align="start" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="12" :lg="12" :md="12" :xl="12">
        <div class="flex w-full gap-4 items-center">
          <div class="text-sm">
            <h5 class="text-2xl">Tashkilot avtomashinalari</h5>
          </div>
        </div>
      </a-col>
      <a-col :xs="12" :sm="12" :lg="12" :md="12" :xl="12">
        <div class="flex items-center justify-end">
          <a-input
            v-model:value="searchValue"
            allowClear
            placeholder="Qidirish"
            @input="onInput"
            class="hidden! md:flex! max-w-xs w-full mr-2"
          />
        </div>
      </a-col>
    </a-row>
  </a-card>
</template>

<style scoped></style>
