import { useRoute, useRouter } from 'vue-router'

function useQueryParams() {
  const route = useRoute()
  const router = useRouter()

  const getQueries = (prop) => {
    const rawPage = Number(route.query.page)
    const rawSize = Number(route.query.size)
    const queries = {
      ...route.query,
      page: !isNaN(rawPage) ? rawPage - 1 : 0,
      size: !isNaN(rawSize) ? rawSize : Math.floor((window.innerHeight - 300) / 70),
    }

    return prop ? queries[prop] : queries
  }

  const setQueries = async ({ ...props } = {}, { clear = false, saveHistory = true } = {}) => {
    const routeObject = {
      query: clear || Object.assign({ ...route?.query }, props),
    }

    saveHistory ? await router.push(routeObject) : await router.replace(routeObject)
  }
  return {
    getQueries,
    setQueries,
  }
}

export default useQueryParams
