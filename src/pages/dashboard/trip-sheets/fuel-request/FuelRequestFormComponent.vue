<script setup>
import { onMounted, reactive } from 'vue'
import useTrip from '@/stores/trip.pinia.js'
import useUsers from '@/stores/users.pinia.js'
import IconSave from '@/icons/IconSave.vue'
import useModal from '@/composables/useModal.js'

const tripStore = useTrip()
const userStore = useUsers()
const props = defineProps({
  modalKey: Number,
  driver: Number,
  car: Number,
})
const modal = useModal()
const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  car: requiredFieldRule,
  driver: requiredFieldRule,
  requested_amount: requiredFieldRule,
})

const onFinish = () => {
  tripStore.createRequest(() => modal.close(props.modalKey))
}

onMounted(() => {
  tripStore.requestModel.driver = props.driver
  tripStore.requestModel.car = props.car
})
</script>

<template>
  <a-form
    name="requestForm"
    :model="tripStore.requestModel"
    layout="vertical"
    @finish="onFinish"
    :rules="rules"
  >
    <a-row :gutter="24">
      <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
        <a-form-item label="Haydovchi" name="driver">
          <a-select v-model:value="tripStore.tripModel.driver" disabled>
            <a-select-option v-for="driver in userStore.users" :key="driver.id" :value="driver.id">
              {{ driver.full_name }}
            </a-select-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
        <a-form-item label="Avtomashina" name="car">
          <a-select v-model:value="tripStore.requestModel.car" disabled>
            <a-select-option v-for="car in userStore.carList" :key="car.id" :value="car.id">
              {{ car.model + ' - ' + car.plate_number }}
            </a-select-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
        <a-form-item label="So'ralayotgan miqdor" name="requested_amount">
          <a-input v-model:value="tripStore.requestModel.requested_amount" />
        </a-form-item>
      </a-col>
    </a-row>
    <a-form-item class="text-right">
      <a-button html-type="submit" type="primary" :loading="tripStore.loadingAction">
        <template #icon>
          <icon-save />
        </template>
        Saqlash
      </a-button>
    </a-form-item>
  </a-form>
</template>

<style scoped></style>
