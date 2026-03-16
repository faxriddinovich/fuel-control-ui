import { defineStore } from 'pinia'
import { ApiGetOrgCars } from '@/api/cars.api.js'
import { useCore } from '@/stores/core.pinia.js'

const useCars = defineStore('carsStore', {
  state: () => ({
    loading: false,
    loadingList: false,
    carList: [],
  }),
  actions: {
    getOrgCarList(params = {}) {
      this.loadingList = true
      ApiGetOrgCars(params)
        .then(({ data }) => {
          this.carList = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
  },
})

export default useCars
