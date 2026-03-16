<script setup>
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import useTrip from '@/stores/trip.pinia.js'
import { onUnmounted, reactive, ref } from 'vue'
import useModal from '@/composables/useModal.js'
import IconSave from '@/icons/IconSave.vue'

const props = defineProps({
  tripId: Number,
  modalKey: Number,
  start_odometer: Number,
})
const modal = useModal()
const tripStore = useTrip()
const rules = reactive({
  end_odometer: [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }],
  end_time: [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }],
})

const onFinish = () => {
  tripStore.closeTrip(props.tripId, () => modal.close(props.modalKey))
}

onUnmounted(() => {
  tripStore.clearCurrentTripSheet()
})
</script>

<template>
  <page-loader-component :loading="tripStore.loadingModal" size="default">
    <a-form
      name="tripForm"
      :model="tripStore.tripModel"
      layout="vertical"
      @finish="onFinish"
      :rules="rules"
    >
      <a-row :gutter="24">
        <a-col :xs="12" :md="12" :sm="12" :lg="12" :xl="12">
          <a-form-item label="Kirish vaqti" name="end_time">
            <a-date-picker
              format="DD-MM-YYYY HH:mm"
              :show-time="{ format: 'HH:mm' }"
              v-model:value="tripStore.tripModel.end_time"
              placeholder="Avtomashina kirish vaqti"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="12" :md="12" :sm="12" :lg="12" :xl="12">
          <a-form-item label="Odometer ko'rsatgichi" name="end_odometer">
            <a-input v-model:value="tripStore.tripModel.end_odometer" />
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
  </page-loader-component>
</template>

<style scoped></style>
