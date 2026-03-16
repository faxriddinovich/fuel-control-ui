<script setup>
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import useUsers from '@/stores/users.pinia.js'
import { reactive } from 'vue'
import IconSave from '@/icons/IconSave.vue'
import useModal from '@/composables/useModal.js'

const usersStore = useUsers()
const modal = useModal()
const props = defineProps({
  modalKey: Number,
})
const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  license_number: requiredFieldRule,
})

const onFinish = () => {
  usersStore.setDriverLicence(() => modal.close(props.modalKey))
}
</script>

<template>
  <page-loader-component :loading="usersStore.loadingModal" size="default">
    <a-form
      name="driverForm"
      :model="usersStore.driverModel"
      layout="vertical"
      @finish="onFinish"
      :rules="rules"
    >
      <a-form-item label="Guvohnoma raqami" name="license_number">
        <a-input v-model:value="usersStore.driverModel.license_number" />
      </a-form-item>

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
