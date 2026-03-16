import axios from 'axios'

axios.defaults.withCredentials = true

const instance = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1',
  withCredentials: true,
})

function getCookie(name) {
  let cookieValue = null

  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';')

    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim()

      if (cookie.substring(0, name.length + 1) === name + '=') {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1))
        break
      }
    }
  }

  return cookieValue
}

export const API = ({ url, ...props }) => {
  if ('pk' in props && props.pk) {
    url = `${url}/${props.pk}/`
  }

  if (props.method !== 'get') {
    const csrftoken = getCookie('csrftoken')

    props.headers = {
      ...(props.headers || {}),
      'X-CSRFToken': csrftoken,
    }
  }

  return instance({
    url,
    ...props,
  })
}
