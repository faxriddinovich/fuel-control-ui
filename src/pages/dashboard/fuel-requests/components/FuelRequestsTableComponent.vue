<script setup>
import useFuelRequests from '@/stores/fuel-requests.pinia.js'
import { reactive, ref } from 'vue'
import { formatDate } from '@/utils/helpers.js'
import IconEdit from '@/icons/IconEdit.vue'
import IconTrash from '@/icons/IconTrash.vue'
import IconClose from '@/components/icons/outline/IconClose.vue'
import IconCheck from '@/components/icons/outline/IconCheck.vue'

const fuelRequestStore = useFuelRequests()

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
    dataIndex: 'driver_name',
    key: 'driver_name',
    title: 'Haydovchi',
    align: 'center',
  },
  {
    dataIndex: 'car',
    key: 'car',
    title: 'Avtomashina',
    align: 'center',
    customRender: ({ record }) => `${record.car_model} - ${record.plate_number}`,
  },
  {
    dataIndex: 'created_at',
    key: 'created_at',
    title: 'Sanasi',
    align: 'center',
    customRender: ({ record }) => formatDate(record.created_at),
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
  },
])

const approveRequest = (id) => {
  fuelRequestStore.approveOrRejectRequest({ id, status: 'APPROVED' })
}

const rejectRequest = (id) => {
  fuelRequestStore.approveOrRejectRequest({ id, status: 'REJECTED' })
}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="fuelRequestStore.loadingList"
      bordered
      :data-source="fuelRequestStore.requestList"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <template v-if="record.status === 'PENDING'">
            <a-popconfirm
              cancel-text="Yoq"
              ok-text="Ha"
              title="Tasdiqlashga aminmisiz"
              @confirm="approveRequest(record.id)"
            >
              <a-button class="mr-2" :loading="fuelRequestStore.loadingApprove[record.id]">
                <template #icon>
                  <icon-check class="max-[769px]:text-xl" />
                </template>
              </a-button>
            </a-popconfirm>
            <a-popconfirm
              cancel-text="Yoq"
              ok-text="Ha"
              title="Rad etishga aminmisiz"
              @confirm="rejectRequest(record.id)"
            >
              <a-button danger :loading="fuelRequestStore.loadingApprove[record.id]">
                <template #icon>
                  <icon-close class="max-[769px]:text-xl" />
                </template>
              </a-button>
            </a-popconfirm>
          </template>
          <template v-else>
            <a-tag :color="record.status === 'APPROVED' ? 'green' : 'red'">
              {{ record.status === 'APPROVED' ? 'Tasdiqlandi' : 'Rad etildi' }}
            </a-tag>
          </template>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<style scoped></style>
