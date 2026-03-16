<script setup>
import useFuelRequests from '@/stores/fuel-requests.pinia.js'
import { reactive, ref } from 'vue'
import { formatDate } from '@/utils/helpers.js'

const fuelStore = useFuelRequests()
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
    dataIndex: 'created_at',
    key: 'created_at',
    title: 'Sana',
    align: 'center',
    customRender: ({ record }) => (record.created_at ? formatDate(record.created_at) : ' - '),
  },
  {
    dataIndex: 'driver_name',
    key: 'driver_name',
    title: 'Haydovchi',
    align: 'center',
    customRender: ({ record }) => record.driver_name || ' - ',
  },
  {
    dataIndex: 'car',
    key: 'car',
    title: 'Avtomashina',
    align: 'center',
    customRender: ({ record }) => record.car_model + ' - ' + record.car_plate_number,
  },
  {
    dataIndex: 'created_user',
    key: 'created_user',
    title: 'Operator',
    align: 'center',
  },
  {
    dataIndex: 'amount',
    key: 'amount',
    title: 'Quyilgan miqdor',
    align: 'center',
  },
])
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="fuelStore.loadingList"
      bordered
      :data-source="fuelStore.fuelLog.content"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #footer>
        <div class="w-full flex items-center justify-between">
          <span>Jami quyilgan yonilg'i miqdori</span>
          <b>{{ fuelStore.fuelLog.total_amount }} L</b>
        </div>
      </template>
    </a-table>
  </a-card>
</template>

<style scoped></style>
