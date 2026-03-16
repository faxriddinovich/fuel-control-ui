<script setup>
import useModal from '@/composables/useModal.js'
import IconPlus from '@/icons/IconPlus.vue'
import { markRaw, ref } from 'vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { debounce } from '@/utils/debounce.js'
import TripSheetFormComponent from '@/pages/dashboard/trip-sheets/components/TripSheetFormComponent.vue'

const { open } = useModal()

const { setQueries, getQueries } = useQueryParams()

const user = ref(JSON.parse(localStorage.getItem('user')))
const searchValue = ref(getQueries('search') || undefined)
const statusValue = ref(getQueries('status') || undefined)
const screenWidth = ref(window.innerWidth)

const onInput = (event) => {
  debounce(
    'search-users',
    () => setQueries({ search: event.target.value || null }, { saveHistory: false }),
    500,
  )
}

const handleStatusChange = (value) => {
  setQueries({ status: value }, { saveHistory: false })
}

const openForm = () => {
  open({
    title: "Yo'l varaqasi yaratish",
    closable: true,
    width: 900,
    component: markRaw(TripSheetFormComponent),
  })
}
</script>

<template>
  <a-card class="mb-3">
    <a-row :gutter="[12, 12]" align="center" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="8">
        <h5 class="text-xl">Yo'l varaqalari</h5>
      </a-col>
      <a-col :xs="12" :sm="16" class="!flex justify-end gap-2">
        <a-input
          v-model:value="searchValue"
          allowClear
          placeholder="Qidirish"
          @input="onInput"
          class="hidden! md:flex! max-w-xs w-full mr-2"
        />
        <a-select
          v-model:value="statusValue"
          placeholder="Status"
          style="width: 300px"
          @change="handleStatusChange"
          allow-clear
        >
          <a-select-option value="ACTIVE">Active</a-select-option>
          <a-select-option value="CLOSED">Closed</a-select-option>
        </a-select>
        <a-button
          :size="screenWidth <= 500 ? 'small' : 'middle'"
          @click="openForm"
          block
          v-if="user.role === 'OPERATOR'"
          type="primary"
          class="px-2! sm:px-3!"
        >
          <template #icon>
            <icon-plus class="max-[769px]:text-xl" />
          </template>
          <span class="max-[769px]:!hidden">Qo'shish</span>
        </a-button>
      </a-col>
    </a-row>
  </a-card>
</template>

<style lang="scss" scoped></style>
