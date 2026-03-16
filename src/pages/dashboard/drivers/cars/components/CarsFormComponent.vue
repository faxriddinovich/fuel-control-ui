<script setup>
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import useUsers from '@/stores/users.pinia.js'
import { onUnmounted, reactive, ref } from 'vue'
import useModal from '@/composables/useModal.js'
import IconSave from '@/icons/IconSave.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const props = defineProps({
  modalKey: Number,
})
const usersStore = useUsers()
const modal = useModal()

const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  model: requiredFieldRule,
  plate_number: requiredFieldRule,
  volume: requiredFieldRule,
  daily_fuel_limit: requiredFieldRule,
  fuel_type: requiredFieldRule,
  consumption: requiredFieldRule,
})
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

const onFinish = () => {
  usersStore.carModel.id
    ? usersStore.updateCar(() => {
        modal.close(props.modalKey)
        usersStore.getCarList({}, route.params.id)
      })
    : usersStore.createCarByDriverId(route.params.id, () => modal.close(props.modalKey))
}

onUnmounted(()=>{
  usersStore.clearCurrentCarModel()
})
</script>

<template>
  <page-loader-component :loading="usersStore.loadingModal" size="default">
    <a-form
      name="carForm"
      :model="usersStore.carModel"
      layout="vertical"
      @finish="onFinish"
      :rules="rules"
    >
      <a-row :gutter="24">
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Modeli" name="model">
            <a-input v-model:value="usersStore.carModel.model" placeholder="Cobalt" />
          </a-form-item>
        </a-col>
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Avtomashina raqami" name="plate_number">
            <a-input v-model:value="usersStore.carModel.plate_number" placeholder="01A117AA" />
          </a-form-item>
        </a-col>
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Yonilg'i turi" name="fuel_type">
            <a-select
              v-model:value="usersStore.carModel.fuel_type"
              @change="() => (usersStore.carModel.daily_fuel_limit = null)"
            >
              <a-select-option v-for="item in fuelTypes" :key="item.value" :value="item.value">
                {{ item.label }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Bak sig'imi" name="volume">
            <a-input v-model:value="usersStore.carModel.volume" placeholder="40" />
          </a-form-item>
        </a-col>
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Yonilg'i sarfi (har 100km uchun)" name="consumption">
            <a-input v-model:value="usersStore.carModel.consumption" placeholder="10" />
          </a-form-item>
        </a-col>
        <a-col :xs="12" :sm="12" :md="8" :lg="8" :xg="8">
          <a-form-item label="Bir kunlik yonilg'i limiti" name="daily_fuel_limit">
            <a-input v-model:value="usersStore.carModel.daily_fuel_limit" placeholder="160" />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item class="text-right">
        <a-button html-type="submit" type="primary" :loading="usersStore.loadingAction">
          <template #icon>
            <icon-save />
          </template>
          Saqlash
        </a-button>
      </a-form-item>
    </a-form>
  </page-loader-component>
</template>

<style scoped></style>
