<script setup>
import IconEdit from '@/icons/IconEdit.vue'
import useUsers from '@/stores/users.pinia.js'
import { markRaw, reactive, ref } from 'vue'
import useModal from '@/composables/useModal.js'
import DriversFormComponent from '@/pages/dashboard/drivers/components/DriversFormComponent.vue'
import IconCar from '@/components/icons/outline/IconCar.vue'
import { useRoute, useRouter } from 'vue-router'
import IconTrash from '@/icons/IconTrash.vue'
import CarsFormComponent from '@/pages/dashboard/drivers/cars/components/CarsFormComponent.vue'

const usersStore = useUsers()

const modal = useModal()
const router = useRouter()
const fuelTypes = ref([
  {
    value: 'DIESEL',
    label: 'Solyarka',
  },
  {
    value: 'PETROL',
    label: 'Benzin',
  },
  {
    value: 'COMPRESSED_GAS',
    label: 'Siqilgan tabiiy gaz(Metan - CNG)',
  },
  {
    value: 'PETROLIUM_GAS',
    label: 'Suyultirilgan neft gazi(Propan, Butan)',
  },
  {
    value: 'ELECTR',
    label: 'Elektr',
  },
  {
    value: 'HYBRID',
    label: 'Gibrid',
  },
])

const getFuelType = (value) => {
  const fuelType = fuelTypes.value.find((item) => item.value === value)
  return fuelType?.label
}
const route = useRoute()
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
    dataIndex: 'model',
    key: 'model',
    title: 'Model',
    align: 'center',
  },
  {
    dataIndex: 'plate_number',
    key: 'plate_number',
    title: 'Avtomashina raqami',
    align: 'center',
  },
  {
    dataIndex: 'volume',
    key: 'volume',
    title: "Bak sig'imi",
    align: 'center',
  },
  {
    dataIndex: 'consumption',
    key: 'consumption',
    title: "Yonilg'i sarfi",
    align: 'center',
  },
  {
    dataIndex: 'fuel_type',
    key: 'fuel_type',
    title: "Yonilg'i turi",
    align: 'center',
    customRender: ({ record }) => getFuelType(record.fuel_type),
  },
  {
    dataIndex: 'daily_fuel_limit',
    key: 'daily_fuel_limit',
    title: 'Kunlik limit',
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
  usersStore.getCarById(id)
  modal.open({
    title: "Avtomashina ma'lumotlarini tahrirlash",
    closable: true,
    width: 900,
    component: markRaw(CarsFormComponent),
  })
}

const deleteCar = (id) => {
  usersStore.deleteCar(id, () => usersStore.getCarList({}, route.params.id))
}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="usersStore.loadingList"
      bordered
      :data-source="usersStore.carList"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <a-button class="mr-2" @click="openForm(record.id)">
            <template #icon>
              <icon-edit class="max-[769px]:text-xl" />
            </template>
          </a-button>
          <a-popconfirm
            cancel-text="Yoq"
            ok-text="Ha"
            title="Avtomashinani o'chirishga aminmisiz"
            @confirm="deleteCar(record.id)"
          >
            <a-button danger>
              <template #icon>
                <icon-trash class="max-[769px]:text-xl" />
              </template>
            </a-button>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<style lang="scss" scoped></style>
