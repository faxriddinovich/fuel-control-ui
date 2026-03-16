import { defineStore } from 'pinia'
import {
  ApiApproveRequest,
  ApiCloseTrip,
  ApiCreateRequest,
  ApiCreateTrip,
  ApiGetTripList,
  ApiUpdateTrip,
} from '@/api/trip.api.js'
import { useCore } from '@/stores/core.pinia.js'

const useTrip = defineStore('trip', {
  state: () => ({
    loading: false,
    loadingList: false,
    loadingAction: false,
    loadingModal: false,
    tripList: [],
    tripModel: {
      id: null,
      driver: null,
      vehicle: null,
      start_odometer: null,
      start_time: null,
      fuel_amount: null,
      end_odometer: null,
      end_time: null,
    },
    requestModel: {
      driver: null,
      car: null,
      requested_amount: null,
    },
  }),
  actions: {
    getTripList(params = {}) {
      this.loadingList = true
      ApiGetTripList(params)
        .then(({ data }) => {
          this.tripList = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
    createTrip(successCallback = null, failureCallback = null) {
      this.loadingAction = true
      ApiCreateTrip(this.tripModel)
        .then(({ data }) => {
          successCallback?.()
          this.getTripList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
          failureCallback?.(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    updateTrip(callback = null) {
      this.loadingAction = true
      ApiUpdateTrip(this.tripModel)
        .then(({ data }) => {
          callback?.()
          this.getTripList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    closeTrip(id, successCallback = null) {
      this.loadingAction = true
      ApiCloseTrip({
        end_odometer: this.tripModel.end_odometer,
        id,
        end_time: this.tripModel.end_time,
      })
        .then(({ data }) => {
          successCallback?.()
          this.getTripList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    createRequest(callback = null) {
      this.loadingAction = true
      ApiCreateRequest(this.requestModel)
        .then(({ data }) => {
          callback?.()
          window.location.reload()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    approveRequest(callback = null) {
      this.loadingAction = true
      ApiApproveRequest({ status: 'approved', id: 1 })
        .then(({ data }) => {
          callback?.()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    clearCurrentTripSheet() {
      this.tripModel = {
        id: null,
        driver: null,
        vehicle: null,
        start_odometer: null,
        start_time: null,
        fuel_amount: null,
        end_odometer: null,
        end_time: null,
      }
    },
  },
})

export default useTrip
