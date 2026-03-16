<script setup>
import IconEdit from '@/icons/IconEdit.vue'
import useUsers from '@/stores/users.pinia.js'
import { markRaw, reactive, ref } from 'vue'
import useModal from '@/composables/useModal.js'
import DriversFormComponent from '@/pages/dashboard/drivers/components/DriversFormComponent.vue'
import IconCar from '@/components/icons/outline/IconCar.vue'
import { useRouter } from 'vue-router'

const usersStore = useUsers()

const modal = useModal()
const router = useRouter()
const screenWidth = ref(window.innerWidth)
const columns = reactive([
  {
    dataIndex: 'index',
    key: 'index',
    title: 'Num',
    width: 75,
    align: 'center',
    customRender: ({ index }) => index + 1,
    fixed: screenWidth.value > 1000 ? 'left' : undefined,
  },
  {
    dataIndex: 'full_name',
    key: 'full_name',
    title: 'FISH',
  },
  {
    dataIndex: 'username',
    key: 'username',
    title: 'Username',
  },
  {
    dataIndex: 'license_number',
    key: 'license_number',
    title: 'Guvohnoma raqami',
    align: 'center',
  },
  {
    dataIndex: 'actions',
    key: 'actions',
    title: 'Harakatlar',
    align: 'center',
    fixed: screenWidth.value > 1000 ? 'right' : undefined,
  },
])

const openForm = (id) => {
  usersStore.getDriverById(id)
  modal.open({
    title: 'Haydovchini tahrirlash',
    closable: true,
    width: 600,
    component: markRaw(DriversFormComponent),
  })
}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="usersStore.loadingList"
      bordered
      :data-source="usersStore.users"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <a-button
            v-if="record.license_number"
            class="mr-2"
            @click="() => router.push({ name: 'CarList', params: { id: record.id } })"
          >
            <template #icon>
              <icon-car />
            </template>
          </a-button>
          <a-button @click="openForm(record.id)">
            <template #icon>
              <icon-edit class="max-[769px]:text-xl" />
            </template>
          </a-button>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<style lang="scss" scoped></style>
