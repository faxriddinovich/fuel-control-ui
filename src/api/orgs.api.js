import { API } from '@/api/API.js'

export const ApiGetOrgList = (params) => {
  return API({
    url: 'organization/list',
    params,
  })
}

export const ApiGetOrgDetail = (id) => {
  return API({
    url: 'organization/detail',
    pk: id
  })
}

export const ApiCreateOrg = (data) => {
  return API({
    url: 'organization/create/',
    data,
    method: 'post',
  })
}

export const ApiUpdateOrg = (data) => {
  return API({
    url: 'organization/update',
    data,
    method: 'put',
    pk: data.id
  })
}
