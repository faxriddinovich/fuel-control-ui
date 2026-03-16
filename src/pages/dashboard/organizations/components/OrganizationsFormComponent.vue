<script setup>
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import { onMounted, reactive } from 'vue'
import useOrgs from '@/stores/org.pinia.js'
import IconSave from '@/icons/IconSave.vue'
import useModal from '@/composables/useModal.js'
import useUsers from '@/stores/users.pinia.js'

const props = defineProps({
  modalKey: Number,
})
const orgStore = useOrgs()
const usersStore = useUsers()
const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  name: requiredFieldRule,
  admin: requiredFieldRule,
})
const modal = useModal()

const onFinish = () => {
  if (orgStore.orgModel.id) orgStore.updateOrg(() => modal.close(props.modalKey))
  else orgStore.createOrg(() => modal.close(props.modalKey))
}

onMounted(() => {
  usersStore.getUserList()
})
</script>

<template>
  <page-loader-component :loading="orgStore.loadingModal" size="default">
    <a-form
      name="orgForm"
      :model="orgStore.orgModel"
      layout="vertical"
      @finish="onFinish"
      :rules="rules"
    >
      <a-form-item label="Tashkilot nomi" name="name">
        <a-input v-model:value="orgStore.orgModel.name" placeholder="Samarqand viloyat IIB" />
      </a-form-item>

      <a-form-item label="Tashkilot rahbari" name="admin">
        <a-select v-model:value="orgStore.orgModel.admin">
          <a-select-option v-for="user in usersStore.users" :key="user.id" :value="user.id">
            {{ user.full_name }}
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item class="text-right">
        <a-button html-type="submit" type="primary" :loading="orgStore.loadingAction">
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
