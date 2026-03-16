import { defineStore } from 'pinia'
import {
  ApiApproveOrRejectRequest,
  ApiGetFuelLog,
  ApiGetRequestList,
} from '@/api/fuel-request.api.js'
import { useCore } from '@/stores/core.pinia.js'

const useFuelRequests = defineStore('fuelRequests', {
  state: () => ({
    loading: false,
    loadingList: false,
    loadingApprove: {},
    requestList: [],
    fuelLog: {
      content: [],
      total_amount: 0,
    },
  }),
  actions: {
    getRequestList(params = {}) {
      this.loadingList = true
      ApiGetRequestList(params)
        .then(({ data }) => {
          this.requestList = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => {
          this.loadingList = false
        })
    },
    approveOrRejectRequest(data) {
      this.loadingApprove[data.id] = true
      ApiApproveOrRejectRequest(data)
        .then(({ data }) => {
          this.getRequestList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => {
          this.loadingApprove[data.id] = false
        })
    },
    getFuelLog(params = {}) {
      this.loadingList = true
      ApiGetFuelLog(params)
        .then(({ data }) => {
          this.fuelLog.content = data.loglist
          this.fuelLog.total_amount = data.total_amount
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => {
          this.loadingList = false
        })
    },
  },
})

export default useFuelRequests
