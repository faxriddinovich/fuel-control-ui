<script setup>
import useAuth from '@/stores/auth.pinia.js'
import { useCore } from '@/stores/core.pinia.js'
import { onMounted } from 'vue'

const authStore = useAuth()
const coreStore = useCore()

const onSubmit = () => {
  authStore.login()
}

onMounted(() => {
  const user = localStorage.getItem('user')
  if (user) {
    coreStore.redirect('/dashboard')
  }
})
</script>

<template>
  <main class="login">
    <a-row align="center" justify="center" :gutter="[12,12]">
      <a-col :xs="8" :sm="8" :md="6" :lg="6" class="login-form">
        <div class="w-full flex flex-col justify-center gap-2 items-center mb-3">
          <h3>Samarqand viloyati IIB</h3>
          <b>RAQAMLI YO'L VARAQASI</b>
        </div>
        <a-form name="loginForm" :model="authStore.loginModel" layout="vertical" @finish="onSubmit">
          <a-form-item
            name="username"
            label="Login"
            :rules="[
              {
                required: true,
                message: `Iltimos to'ldiring!`,
              },
            ]"
          >
            <a-input
              v-model:value="authStore.loginModel.username"
              placeholder="Iltimos to'ldiring"
            />
          </a-form-item>
          <a-form-item
            name="password"
            label="Parol"
            :rules="[
              {
                required: true,
                message: `Iltimos to'ldiring!`,
              },
            ]"
          >
            <a-input-password
              v-model:value="authStore.loginModel.password"
              placeholder="Iltimos to'ldiring"
            />
          </a-form-item>
          <div>
            <a-button :loading="authStore.loading" block type="primary" html-type="submit">
              Tizimga kirish
            </a-button>
          </div>
        </a-form>
      </a-col>
    </a-row>
  </main>
</template>

<style scoped>
.login {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.login :deep(.ant-row){
  width: 100%;
}
</style>
