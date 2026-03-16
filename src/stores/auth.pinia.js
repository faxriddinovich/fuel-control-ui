import { defineStore } from 'pinia'
import { useCore } from '@/stores/core.pinia.js'
import { ApiGetUserMe, ApiLogin } from '@/api/auth.api.js'

const useAuth = defineStore('auth', {
  state: () => ({
    loading: false,
    loadingMe: false,
    loginModel: {
      username: null,
      password: null,
    },
    user: null,
  }),
  actions: {
    login() {
      this.loading = true
      ApiLogin(this.loginModel)
        .then(({ data }) => {
          this.getMe()
        })
        .catch((err) => useCore().switchStatus(err))
        .finally(() => (this.loading = false))
    },

    logout() {
      sessionStorage.clear()
      localStorage.clear()
      window.location.href = '/login'
    },

    getMe(callback = null) {
      this.loadingMe = true
      ApiGetUserMe()
        .then(({ data }) => {
          this.user = data
          const localUser = JSON.parse(localStorage.getItem('user'))
          if (!localUser) localStorage.setItem('user', JSON.stringify(data))
          useCore().redirect('/dashboard')
          callback?.()
        })
        .catch((err) => useCore().switchStatus(err))
        .finally(() => (this.loadingMe = false))
    },
  },
})

export default useAuth
