import { defineStore } from 'pinia'
import { ApiGetReports } from '@/api/auth.api.js'
export const useCore = defineStore('core', {
  state: () => ({
    lng: localStorage.getItem('lang') || 'uz',

    loadingUrl: new Set([]),
    loadingReport: false,
    loadingMain: false,
    toastContent: null,
    redirectUrl: null,
    reports: {},
  }),
  actions: {
    redirect(url = null) {
      this.redirectUrl = url
    },
    setToast(obj = null) {
      this.toastContent = obj
    },
    changeLocale(locale) {
      localStorage.setItem('lang', locale)
      window.location.reload()
    },
    getReports() {
      this.loadingReport = true
      ApiGetReports()
        .then(({ data }) => {
          this.reports = data
        })
        .catch((err) => {
          this.switchStatus(err)
        })
        .finally(() => (this.loadingReport = false))
    },
    switchStatus(err) {
      try {
        const { response, message = 'Error' } = err
        const { data, status } = response
        let toastMessage = {
          type: 'error',
          message: message,
        }
        if (status >= 200 && status <= 300) {
          toastMessage = {
            message: 'Success',
            type: 'success',
          }
        }
        if (status >= 400 && status < 500) {
          if (typeof data !== 'string' && 'message' in data && data.message !== '') {
            toastMessage.message = data.message ? data.message : message
          }
          if (typeof data === 'string') {
            toastMessage.message = data
          }
        }
        if (status >= 500) {
          toastMessage = {
            message: `Server bilan bog'liq hatolik. Tizim administratoriga murojaat qiling!`,
            type: 'error',
          }
        }
        this.setToast(toastMessage)
      } catch (err) {
        this.setToast({
          type: 'error',
          message: 'ERROR!',
        })
      }
    },
  },
})
