<script setup>
import useModal from '@/composables/useModal.js'
import IconPlus from '@/icons/IconPlus.vue'
import { markRaw, ref } from 'vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { debounce } from '@/utils/debounce.js'
import IconFilter from '@/components/icons/solid/IconFilter.vue'
import UsersFormComponent from '@/pages/dashboard/users/components/UsersFormComponent.vue'
import OrganizationsFormComponent from '@/pages/dashboard/organizations/components/OrganizationsFormComponent.vue'

const { open } = useModal()

const { setQueries, getQueries } = useQueryParams()

const searchValue = ref(getQueries('search') || undefined)
const showFilter = ref(false)
const screenWidth = ref(window.innerWidth)

const onInput = (event) => {
  debounce(
    'search-orgs',
    () => setQueries({ search: event.target.value || null }, { saveHistory: false }),
    500,
  )
}

const openForm = () => {
  open({
    title: "Tashkilot qo'shish",
    closable: true,
    width: 600,
    component: markRaw(OrganizationsFormComponent),
  })
}
</script>

<template>
  <a-card class="mb-3">
    <a-row :gutter="[12, 12]" align="center" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="8">
        <h5 class="text-xl">Tashkilotlar</h5>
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
        <a-button
          :size="screenWidth <= 500 ? 'small' : 'middle'"
          @click="() => openForm()"
          block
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
