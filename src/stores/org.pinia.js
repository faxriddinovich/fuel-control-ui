import { defineStore } from 'pinia'
import { ApiCreateOrg, ApiGetOrgDetail, ApiGetOrgList, ApiUpdateOrg } from '@/api/orgs.api.js'
import { useCore } from '@/stores/core.pinia.js'

const useOrgs = defineStore('orgs', {
  state: () => ({
    loadingList: false,
    loadingAction: false,
    loadingModal: false,
    orgList: [],
    orgModel: {
      id: null,
      name: null,
      admin: null,
    },
  }),
  actions: {
    getOrgList(params = {}) {
      this.loadingList = true
      ApiGetOrgList(params)
        .then(({ data }) => {
          this.orgList = data.results
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingList = false))
    },
    getOrgDetails(id) {
      this.loadingModal = true
      ApiGetOrgDetail(id)
        .then(({ data }) => {
          this.orgModel = data
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingModal = false))
    },
    createOrg(callback = null) {
      this.loadingAction = true
      const data = this.orgModel
      delete data.id
      ApiCreateOrg(data)
        .then(({ data }) => {
          callback?.()
          this.getOrgList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
    updateOrg(callback = null) {
      this.loadingAction = true
      ApiUpdateOrg(this.orgModel)
        .then(({ data }) => {
          callback?.()
          this.getOrgList()
        })
        .catch((err) => {
          useCore().switchStatus(err)
        })
        .finally(() => (this.loadingAction = false))
    },
  },
})

export default useOrgs
