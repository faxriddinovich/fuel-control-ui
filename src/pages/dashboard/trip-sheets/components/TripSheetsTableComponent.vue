<script setup>
import useTrip from '@/stores/trip.pinia.js'
import { computed, markRaw, reactive, ref } from 'vue'
import { formatDate } from '@/utils/helpers.js'
import IconClose from '@/components/icons/outline/IconClose.vue'
import useModal from '@/composables/useModal.js'
import TripSheetCloseFormComponent from '@/pages/dashboard/trip-sheets/components/TripSheetCloseFormComponent.vue'

const tripStore = useTrip()
const screenWidth = ref(window.innerWidth)
const modal = useModal()
const user = ref(JSON.parse(localStorage.getItem('user')))

const columns = computed(() => {
  const allColumns = [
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
      dataIndex: 'number',
      key: 'number',
      title: 'Varaqa raqami',
      align: 'center',
      fixed: screenWidth.value > 1000 ? 'left' : undefined,
    },
    {
      dataIndex: 'full_name',
      key: 'full_name',
      title: 'Haydovchi',
      align: 'center',
      customRender: ({ record }) => record.driver_name + ' ' + record.driver_lastname,
    },
    {
      dataIndex: 'plate_number',
      key: 'plate_number',
      title: 'Avtomashina',
      align: 'center',
      customRender:({record})=>`${record.model} - ${record.plate_number}`,
    },
    {
      dataIndex: 'volume',
      key: 'volume',
      title: "Bak sig'imi",
      align: 'center',
    },
    {
      dataIndex: 'given_fuel_amount',
      key: 'given_fuel_amount',
      title: "Quyilgan yonilg'i miqdori",
      align: 'center',
    },
    {
      dataIndex: 'daily_fuel_limit',
      key: 'daily_fuel_limit',
      title: 'Limit',
      align: 'center',
    },
    {
      dataIndex: 'start_odometer',
      key: 'start_odometer',
      title: 'Chiqishdagi odometer',
      align: 'center',
    },
    {
      dataIndex: 'end_odometer',
      key: 'end_odometer',
      title: 'Kirishdagi odometer',
      align: 'center',
      customRender: ({ record }) => record.end_odometer || ' - ',
    },
    {
      dataIndex: 'start_time',
      key: 'start_time',
      title: 'Chiqish vaqti',
      align: 'center',
      customRender: ({ record }) => (record.start_time ? formatDate(record.start_time) : ' - '),
    },
    {
      dataIndex: 'end_time',
      key: 'end_time',
      title: 'Kirish vaqti',
      align: 'center',
      customRender: ({ record }) => (record.end_time ? formatDate(record.end_time) : ' - '),
    },
    {
      dataIndex: 'distance',
      key: 'distance',
      title: "Bosib o'tilgan masofa",
      align: 'center',
      customRender: ({ record }) => (record.distance ? `${record.distance} km` : ' - '),
    },
    {
      dataIndex: 'status',
      key: 'status',
      title: 'Status',
      align: 'center',
    },
    {
      dataIndex: 'actions',
      key: 'actions',
      title: 'Harakatlar',
      align: 'center',
      fixed: screenWidth.value > 1000 ? 'right' : undefined,
    },
  ]
  return allColumns.filter((col) => {
    if (col.key === 'actions') {
      return user.value.role === 'OPERATOR'
    }
    return true
  })
})

const openForm = (id, start_odometer) => {
  modal.open({
    title: "Yo'l varaqasini yopish",
    closable: true,
    width: 600,
    props: { tripId: id, start_odometer },
    component: markRaw(TripSheetCloseFormComponent),
  })
}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="tripStore.loadingList"
      bordered
      :data-source="tripStore.tripList"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="record.status === 'ACTIVE' ? 'green' : 'red'">{{ record.status }}</a-tag>
        </template>
        <template v-if="column.key === 'actions'">
          <template v-if="record.status === 'ACTIVE'">
            <a-button class="mr-2" @click="openForm(record.id, record.start_odometer)">
              <template #icon>
                <icon-close class="max-[769px]:text-xl" />
              </template>
              Yopish
            </a-button>
          </template>
          <template v-else>
            <a-button danger>Yopilgan</a-button>
          </template>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<style scoped></style>
