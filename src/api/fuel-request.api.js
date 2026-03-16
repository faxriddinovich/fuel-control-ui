import { API } from '@/api/API.js'

export const ApiGetRequestList = (params) => {
  return API({
    url: 'fuel/request/list',
    method: 'get',
    params,
  })
}

export const ApiApproveOrRejectRequest = (data) => {
  return API({
    url: 'fuel/request/approve',
    method: 'post',
    data,
    pk: data.id,
  })
}

export const ApiGetFuelLog = (params) => {
  return API({
    url: 'fuel/log',
    method: 'get',
    params,
  })
}
