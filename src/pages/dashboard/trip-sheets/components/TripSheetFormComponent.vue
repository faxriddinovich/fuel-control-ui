<script setup>
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import useTrip from '@/stores/trip.pinia.js'
import { markRaw, onMounted, onUnmounted, reactive, ref } from 'vue'
import useUsers from '@/stores/users.pinia.js'
import { formatStringToNumber } from '@/composables/index.js'
import IconSave from '@/icons/IconSave.vue'
import useModal from '@/composables/useModal.js'
import FuelRequestFormComponent from '@/pages/dashboard/trip-sheets/fuel-request/FuelRequestFormComponent.vue'

const tripStore = useTrip()
const usersStore = useUsers()
const props = defineProps({
  modalKey: Number,
})

const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  driver: requiredFieldRule,
  vehicle: requiredFieldRule,
  start_odometer: requiredFieldRule,
  start_time: requiredFieldRule,
  fuel_amount: requiredFieldRule,
})
const isLimitExceeded = ref(false)
const modal = useModal()

const handleDriverChange = (value) => {
  tripStore.tripModel.vehicle = null
  usersStore.getCarList({}, value)
}

const onFail = (err) => {
  const { data } = err.response
  if (data && data.code === 'fuel_limit_exceeded') {
    isLimitExceeded.value = true
  }
}

const onFinish = () => {
  tripStore.tripModel.id
    ? tripStore.updateTrip(() => modal.close(props.modalKey))
    : tripStore.createTrip(
        () => modal.close(props.modalKey),
        (err) => onFail(err),
      )
}

const openRequestForm = () => {
  modal.open({
    title: 'Raport yaratish',
    width: 600,
    closable: true,
    props: { driver: tripStore.tripModel.driver, car: tripStore.tripModel.vehicle },
    component: markRaw(FuelRequestFormComponent),
  })
  // modal.close(props.modalKey)
}

onMounted(() => {
  usersStore.getDriverList()
})

onUnmounted(() => {
  tripStore.clearCurrentTripSheet()
})
</script>

<template>
  <page-loader-component :loading="tripStore.loadingModal" size="default">
    <template v-if="!isLimitExceeded">
      <a-form
        name="tripForm"
        :model="tripStore.tripModel"
        layout="vertical"
        @finish="onFinish"
        :rules="rules"
      >
        <a-row :gutter="24">
          <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
            <a-form-item label="Haydovchi" name="driver">
              <a-select v-model:value="tripStore.tripModel.driver" @change="handleDriverChange">
                <a-select-option
                  v-for="driver in usersStore.users"
                  :key="driver.id"
                  :value="driver.id"
                >
                  {{ driver.full_name }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
            <a-form-item label="Avtomashina" name="vehicle">
              <a-select
                v-model:value="tripStore.tripModel.vehicle"
                :disabled="!tripStore.tripModel.driver"
              >
                <a-select-option v-for="car in usersStore.carList" :key="car.id" :value="car.id">
                  {{ car.model + ' - ' + car.plate_number }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
            <a-form-item label="Odometr ko'rsatkichi" name="start_odometer">
              <a-input
                v-model="tripStore.tripModel.start_odometer"
                @input="(e) => (tripStore.tripModel.start_odometer = formatStringToNumber(e))"
              />
            </a-form-item>
          </a-col>
          <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
            <a-form-item label="Chiqish vaqti" name="start_time">
              <a-date-picker
                format="DD-MM-YYYY HH:mm"
                :show-time="{ format: 'HH:mm' }"
                v-model:value="tripStore.tripModel.start_time"
                placeholder="Avtomashina chiqish vaqti"
              />
            </a-form-item>
          </a-col>
          <a-col :xs="12" :md="8" :sm="12" :lg="8" :xl="8">
            <a-form-item label="Quyilgan yonilg'i miqdori" name="fuel_amount">
              <a-input v-model:value="tripStore.tripModel.fuel_amount" placeholder="40" />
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
    <template v-else>
      <h5 class="text-xl">
        Ushbu haydovchi uchun bugungi yonilg'i limitdan oshib ketdi. Qo'shimcha yonilg'i olish uchun
        raport yaratish kerak.
      </h5>
      <div class="flex items-center justify-end gap-2 mt-2">
        <a-button danger @click="modal.close(modalKey)">Bekor qilish</a-button>
        <a-button type="primary" @click="openRequestForm">Yaratish</a-button>
      </div>
    </template>
  </page-loader-component>
</template>

<style scoped></style>
