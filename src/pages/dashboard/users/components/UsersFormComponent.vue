<script setup>
import IconSave from '@/icons/IconSave.vue'
import useUsers from '@/stores/users.pinia.js'
import { computed, onUnmounted, reactive, ref } from 'vue'
import useModal from '@/composables/useModal.js'
import PageLoaderComponent from '@/components/PageLoaderComponent.vue'
import { formatUsername } from '@/composables/index.js'
import PhoneNumberComponent from '@/components/PhoneNumberComponent.vue'
const props = defineProps({
  modalKey: Number,
})
const usersStore = useUsers()
const user = ref(JSON.parse(localStorage.getItem('user')))
const modal = useModal()

const requiredFieldRule = [{ required: true, message: 'Majburiy maydon', trigger: 'blur' }]
const rules = reactive({
  first_name: requiredFieldRule,
  last_name: requiredFieldRule,
  username: requiredFieldRule,
  password: [...requiredFieldRule, { validator: customValidate, trigger: 'change' }],
  role: requiredFieldRule,
})

const isLengthValid = (password) => {
  return password && password.length >= 8
}
const hasLowerCase = (password) => {
  return /(?=.*[a-z])/.test(password)
}
const hasUpperCase = (password) => {
  return /(?=.*[A-Z])/.test(password)
}
const hasExtraCharacter = (password) => {
  return /(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-])/.test(password)
}

function customValidate(_, value) {
  if (!value) {
    return Promise.resolve()
  }
  const validationChecks = [
    {
      isValid: isLengthValid(value),
      msg: "Parol kamida 8 ta belgidan iborat bo'lishi kerak",
    },
    {
      isValid: hasLowerCase(value),
      msg: "Parol kmaida bitta kichik harfni o'z ichiga olishi kerak",
    },
    {
      isValid: hasUpperCase(value),
      msg: "Parol kmaida bitta katta harfni o'z ichiga olishi kerak",
    },
    {
      isValid: hasExtraCharacter(value),
      msg: "Parol kmaida bitta qo'shimcha beligini o'z ichiga olishi kerak",
    },
  ]

  const failedRule = validationChecks.find((check) => !check.isValid)

  if (failedRule) {
    return Promise.reject(failedRule.msg)
  }

  return Promise.resolve()
}

const roleList = computed(() => {
  const list = [{ value: 'ADMIN' }, { value: 'DRIVER' }, { value: 'OPERATOR' }, { value: 'CHIEF' }]
  if (user.value.role === 'ADMIN') {
    list.shift()
  }
  return list
})

const onFinish = () => {
  if (usersStore.userModel.id) usersStore.updateUser(() => modal.close(props.modalKey))
  else usersStore.createUser(() => modal.close(props.modalKey))
}

onUnmounted(() => {
  usersStore.clearCurrentUser()
})
</script>

<template>
  <page-loader-component :loading="usersStore.loadingModal" size="default">
    <a-form
      name="userForm"
      :model="usersStore.userModel"
      layout="vertical"
      @finish="onFinish"
      :rules="rules"
    >
      <a-form-item label="Ism" name="first_name">
        <a-input placeholder="Anvar" v-model:value="usersStore.userModel.first_name" />
      </a-form-item>
      <a-form-item label="Familya" name="last_name">
        <a-input placeholder="Obidov" v-model:value="usersStore.userModel.last_name" />
      </a-form-item>
      <a-form-item label="Username" name="username">
        <a-input
          @input="(e) => (usersStore.userModel.username = formatUsername(e))"
          placeholder="Username"
          v-model:value="usersStore.userModel.username"
        />
      </a-form-item>
      <template v-if="!usersStore.userModel.id">
        <a-form-item label="Parol" name="password">
          <a-input-password
            autocomplete="new-password"
            placeholder="Parol"
            v-model:value="usersStore.userModel.password"
          />
        </a-form-item>
      </template>
      <a-form-item label="Telefon raqam" name="phone_number">
        <phone-number-component v-model:phone="usersStore.userModel.phone_number" />
      </a-form-item>
      <a-form-item label="Rol" name="role">
        <a-select v-model:value="usersStore.userModel.role">
          <a-select-option v-for="role in roleList" :key="role.value" :value="role.value" />
        </a-select>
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
