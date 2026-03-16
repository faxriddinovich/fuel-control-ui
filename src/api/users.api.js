import { API } from '@/api/API.js'

export const ApiGetUserList = (params) => {
  return API({
    url: '/user/list',
    params,
  })
}

export const ApiGetUserDetail = (id) => {
  return API({
    url: '/user/detail',
    pk: id,
  })
}

export const ApiCreateUser = (data) => {
  return API({
    url: '/user/create/',
    method: 'post',
    data,
  })
}
export const ApiUpdateUser = (data) => {
  return API({
    url: '/user/update',
    method: 'put',
    data,
    pk: data.id,
  })
}

export const ApiDeleteUser = (id) => {
  return API({
    url: '/user/delete',
    method: 'delete',
    pk: id,
  })
}

export const ApiGetDriverList = (params) => {
  return API({
    url: '/driver/list',
    params,
  })
}

export const ApiCreateOrUpdateDriver = (data) => {
  return API({
    url: '/driver/set-license/',
    method: 'post',
    data,
  })
}

export const ApiGetCarList = (params, id) => {
  return API({
    url: '/car/list',
    params,
    pk: id,
  })
}

export const ApiCreateCarByDriverId = (data, id) => {
  return API({
    url: '/car/create',
    pk: id,
    data,
    method: 'post',
  })
}

export const ApiUpdateCar = (data) => {
  return API({
    url: '/car/update',
    method: 'put',
    data,
    pk: data.id,
  })
}

export const ApiDeleteCar = (id) => {
  return API({
    url: '/car/delete',
    method: 'delete',
    pk: id,
  })
}
