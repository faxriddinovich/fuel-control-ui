import { API } from '@/api/API.js'

export const ApiLogin = (data) => {
  return API({
    url: '/user/login/',
    data,
    method: 'POST',
  })
}

export const ApiGetUserMe = () => {
  return API({
    url: '/user/me/',
  })
}

export const ApiGetReports = () => {
  return API({
    url: '/reports/get/',
    method: 'get',
  })
}
