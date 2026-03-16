<script setup>
import { ref } from 'vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { debounce } from '@/utils/debounce.js'
import IconFilter from '@/components/icons/solid/IconFilter.vue'

const { setQueries, getQueries } = useQueryParams()

const searchValue = ref(getQueries('search') || undefined)
const showFilter = ref(false)
const screenWidth = ref(window.innerWidth)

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
    <a-row :gutter="[12, 12]" align="center" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="8">
        <h5 class="text-xl">Haydovchilar</h5>
      </a-col>
      <a-col :xs="12" :sm="16" class="!flex justify-end gap-2">
        <a-button
          :size="screenWidth <= 500 ? 'small' : 'middle'"
          class="block! md:hidden!"
          @click="showFilter = !showFilter"
          block
          type="primary"
        >
          <template #icon>
            <icon-filter class="w-4 h-4" />
          </template>
        </a-button>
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
