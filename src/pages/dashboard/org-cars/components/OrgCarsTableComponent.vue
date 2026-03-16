<script setup>
import { reactive, ref } from 'vue'
import useCars from '@/stores/cars.pinia.js'

const carsStore = useCars()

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
])
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="carsStore.loadingList"
      bordered
      :data-source="carsStore.carList"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
    </a-table>
  </a-card>
</template>

<style lang="scss" scoped></style>
