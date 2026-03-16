<script setup>
import AuthController from '@/pages/dashboard/components/AuthController.vue'
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCore } from '@/stores/core.pinia.js'
import { storeToRefs } from 'pinia'
import { message } from 'ant-design-vue'
import theme from '@/utils/AntTheme.js'

const corePinia = useCore()
const { redirectUrl, toastContent } = storeToRefs(corePinia)
const router = useRouter()

watch(redirectUrl, () => {
  if (redirectUrl.value && redirectUrl.value !== '') {
    router.push(`${redirectUrl.value}`)
    useCore().redirect(null)
  }
})

watch(toastContent, () => {
  if (toastContent.value) {
    const toastMessage = toastContent.value || null
    const type = toastContent.value.type || 'success'
    if (type === 'error') {
      return message.error(toastMessage.message)
    }
    if (type === 'success') {
      message.success(toastMessage.message)
    }
    if (type === 'info') {
      message.info(toastMessage.message)
    }
    if (type === 'warning') {
      message.warning(toastMessage.message)
    }
  }
})
</script>

<template>
  <a-config-provider :theme="theme">
    <auth-controller>
      <router-view />
    </auth-controller>
  </a-config-provider>
</template>

<style scoped></style>
