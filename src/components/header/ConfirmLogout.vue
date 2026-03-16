<script setup>
import useModal from '@/composables/useModal.js'
import useAuth from '@/stores/auth.pinia.js'

const auth = useAuth()
const modal = useModal()
const props = defineProps({
  modalKey: Number,
})

const logout = () => {
  auth.logout()
}
</script>

<template>
  <div class="w-full">
    <p class="text-lg">Tizimdan chiqishga aminmisiz?</p>
    <div class="w-full flex items-center justify-end gap-2">
      <a-button @click="() => modal.close(modalKey)" style="width: 24%">
        <span class="px-6!">Yoq</span>
      </a-button>
      <a-button type="primary" @click="logout" style="width: 24%">
        <span class="px-6!">Ha</span>
      </a-button>
    </div>
  </div>
</template>

<style scoped></style>
