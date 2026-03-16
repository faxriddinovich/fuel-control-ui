<script setup>
import IconChevronLeft from '@/components/icons/solid/IconChevronLeft.vue'
import { markRaw, ref } from 'vue'
import { useRouter } from 'vue-router'
import IconPlus from '@/icons/IconPlus.vue'
import useModal from '@/composables/useModal.js'
import CarsFormComponent from '@/pages/dashboard/drivers/cars/components/CarsFormComponent.vue'

const screenWidth = ref(window.innerWidth)
const modal = useModal()
const router = useRouter()
const openForm = () => {
  modal.open({
    title: "Avtomashina qo'shish",
    closable: true,
    width: 900,
    component: markRaw(CarsFormComponent),
  })
}
</script>

<template>
  <a-card class="mb-3">
    <a-row :gutter="[12, 12]" align="start" wrap="wrap" class="items-center">
      <a-col :xs="12" :sm="12" :lg="12" :md="12" :xl="12">
        <div class="flex w-full gap-4 items-center">
          <a-button
            :size="screenWidth <= 500 ? 'small' : 'middle'"
            class="px-2 !w-auto"
            @click="() => router.back()"
          >
            <template #icon>
              <IconChevronLeft class="text-2xl" />
            </template>
          </a-button>
          <div class="text-sm">
            <h5 class="text-2xl">Mashinalar ro'yxati</h5>
          </div>
        </div>
      </a-col>
      <a-col :xs="12" :sm="12" :lg="12" :md="12" :xl="12">
        <div class="flex items-center justify-end">
          <a-button
            :size="screenWidth <= 500 ? 'small' : 'middle'"
            @click="openForm"
            block
            type="primary"
            class="px-2! sm:px-3!"
          >
            <template #icon>
              <icon-plus class="max-[769px]:text-xl" />
            </template>
            <span class="max-[769px]:!hidden">Qo'shish</span>
          </a-button>
        </div>
      </a-col>
    </a-row>
  </a-card>
</template>

<style scoped></style>
