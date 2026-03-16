import { API } from '@/api/API.js'

export const ApiGetTripList = (params) => {
  return API({
    url: '/trip-sheet/list/',
    method: 'get',
    params,
  })
}

export const ApiCreateTrip = (data) => {
  return API({
    url: '/trip-sheet/create/',
    method: 'post',
    data,
  })
}

export const ApiUpdateTrip = (data) => {
  return API({
    url: '/trip-sheet/update/',
    method: 'put',
    data,
    pk: data.id,
  })
}

export const ApiCloseTrip = (data) => {
  return API({
    url: '/trip-sheet/close',
    method: 'post',
    data,
    pk: data.id,
  })
}

export const ApiCreateRequest = (data) => {
  return API({
    url: '/fuel/request/create/',
    method: 'post',
    data,
  })
}

export const ApiApproveRequest = (data) => {
  return API({
    url: '/fuel/request/approve',
    method: 'post',
    data,
    pk: data.id,
  })
}
