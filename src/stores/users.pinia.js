import { defineStore } from 'pinia'
import {
  ApiCreateCarByDriverId,
  ApiCreateOrUpdateDriver,
  ApiCreateUser,
  ApiDeleteCar,
  ApiDeleteUser,
  ApiGetCarList,
  ApiGetDriverList,
  ApiGetUserDetail,
  ApiGetUserList,
  ApiUpdateCar,
  ApiUpdateUser,
} from '@/api/users.api.js'
import { useCore } from '@/stores/core.pinia.js'

const useUsers = defineStore('users', {
  state: () => ({
    loadingList: false,
    loadingAction: false,
    loadingModal: false,
    users: [],
    userModel: {
      id: null,
      username: null,
      first_name: null,
      last_name: null,
      password: null,
      phone_number: null,
      org: null,
      role: null,
    },
    driverModel: {
      id: null,
      license_number: null,
    },
    carList: [],
    carModel: {
      id: null,
      model: null,
      plate_number: null,
      volume: null,
      daily_fuel_limit: 160,
      fuel_type: 'PETROL',
      consumption: null,
    },
  }),
  actions: {
    getUserList(params = {}) {
      this.loadingList = true
      ApiGetUserList(params)
        .then(({ data }) => {
          this.users = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
    getUserById(id) {
      this.loadingModal = true
      ApiGetUserDetail(id)
        .then(({ data }) => {
          this.userModel = {
            ...data,
            phone_number: data.phone_number
              .replace(/^998/, '')
              .replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2-$3-$4'),
          }
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingModal = false))
    },
    createUser(callback = null) {
      this.loadingAction = true
      const data = {
        ...this.userModel,
        phone_number: this.userModel.phone_number
          ? '998' + this.userModel.phone_number.replace(/\D/g, '')
          : null,
      }
      delete data.id
      const user = JSON.parse(localStorage.getItem('user'))
      if (!user && user.role === 'ADMIN') {
        data.org = user.organization?.id
      }
      ApiCreateUser(data)
        .then(() => {
          callback?.()
          this.getUserList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    updateUser(callback = null) {
      this.loadingAction = true
      const data = {
        ...this.userModel,
        phone_number: this.userModel.phone_number
          ? '998' + this.userModel.phone_number.replace(/\D/g, '')
          : null,
      }
      ApiUpdateUser(data)
        .then(({ data }) => {
          callback?.()
          this.getUserList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    deleteUser(id) {
      this.loadingAction = true
      ApiDeleteUser(id)
        .then(() => {
          this.getUserList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    clearCurrentUser() {
      this.userModel = {
        id: null,
        username: null,
        first_name: null,
        last_name: null,
        password: null,
        phone_number: null,
        organization_id: null,
        role: null,
      }
    },
    getDriverList(params = {}) {
      this.loadingList = true
      ApiGetDriverList(params)
        .then(({ data }) => {
          this.users = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
    getDriverById(id) {
      this.loadingModal = true
      const driver = this.users.find((user) => user.id === id)
      if (driver) {
        this.driverModel = { id: driver.id, license_number: driver.license_number }
      }
      this.loadingModal = false
    },
    setDriverLicence(callback = null) {
      this.loadingAction = true
      ApiCreateOrUpdateDriver(this.driverModel)
        .then(({ data }) => {
          callback?.()
          this.getDriverList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    getCarList(params = {}, id) {
      this.loadingList = true
      ApiGetCarList(params, id)
        .then(({ data }) => {
          this.carList = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
    getCarById(id) {
      this.loadingModal = true
      const car = this.carList.find((car) => car.id === id)
      if (car) {
        this.carModel = car
      }
      this.loadingModal = false
    },
    createCarByDriverId(id, callback = null) {
      this.loadingAction = true
      ApiCreateCarByDriverId(this.carModel, id)
        .then(({ data }) => {
          callback?.()
          this.getCarList({}, id)
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    updateCar(callback = null) {
      this.loadingAction = true
      ApiUpdateCar(this.carModel)
        .then(({ data }) => {
          callback?.()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    deleteCar(id, callback = null) {
      this.loadingAction = true
      ApiDeleteCar(id)
        .then(({ data }) => {
          callback?.()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    clearCurrentCarModel() {
      this.carModel = {
        id: null,
        model: null,
        plate_number: null,
        volume: null,
        daily_fuel_limit: 160,
        fuel_type: 'PETROL',
        consumption: null,
      }
    },
  },
})

export default useUsers
