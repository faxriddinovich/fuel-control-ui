import { API } from '@/api/API.js'

export const ApiGetOrgCars = (params) => {
  return API({
    url: 'car/org-cars',
    params,
  })
}
