import dayjs from 'dayjs'

export function infinityScroll(event, totalPages, page, loading, callback) {
  const clientH = event.target.clientHeight
  const scrollTop = event.target.scrollTop
  const scrollH = event.target.scrollHeight
  if (Math.ceil(clientH + scrollTop + 1) >= scrollH && page + 1 < totalPages && !loading) {
    callback(page + 1)
  }
}

export const formatPhoneNumber = (e) => {
  const phone_number = e.target.value
  const v = phone_number?.replace(/[^0-9]/g, '').slice(0, 9)

  const l = v?.length
  let lastValue
  if (l < 3) {
    const reg = new RegExp(`^([0-9]{2})`)
    lastValue = v.replace(reg, '$1')
  } else if (l < 6) {
    const reg = new RegExp(`^([0-9]{2})([0-9]{${l - 2}})`)
    lastValue = v.replace(reg, '$1 $2')
  } else if (l < 8) {
    const reg = new RegExp(`^([0-9]{2})([0-9]{3})([0-9]{${l - 5}})`)
    lastValue = v.replace(reg, '$1 $2-$3')
  } else {
    const reg = new RegExp(`^([0-9]{2})([0-9]{3})([0-9]{2})([0-9]{${l - 7}})`)
    lastValue = v.replace(reg, '$1 $2-$3-$4')
  }

  e.target.value = lastValue
  return lastValue
}

export const formatStringToNumber = (e) => {
  const onlyDigits = e.target.value.toString().replace(/[^0-9]/g, '')
  e.target.value = onlyDigits
  return onlyDigits
}

export const formatUsername = (e) => {
  e.target.value = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ0-9_]/g, '')
  return e.target.value
}

export function formatDuration(ms, format = 'HH:mm:ss') {
  const hours = Math.floor(ms / (1000 * 60 * 60))
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((ms % (1000 * 60)) / 1000)

  if (format === 'HH') {
    return String(hours).padStart(2, '0')
  }

  if (format === 'HH:mm') {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
  }

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function getTimeOfDayMs(timestamp) {
  const date = dayjs(timestamp)
  const startOfDay = date.startOf('day')
  return date.diff(startOfDay)
}

export function getTimestampFromTimeMs(timeMs, format = null) {
  const now = dayjs()
  const startOfDay = now.startOf('day')
  const ms = String(startOfDay.valueOf() + +timeMs)
  if (format) {
    return dayjs(ms).format(format)
  } else return String(startOfDay.valueOf() + +timeMs)
}

export function getTimestampFromSeconds(seconds) {
  if (!seconds) return undefined

  return dayjs().startOf('day').add(seconds, 'second').valueOf().toString()
}

export const formatNumberIP = (e) => {
  let value = e.target.value.toString()
  value = value.replace(/[^0-9.]/g, '')
  value = value.replace(/\.{2,}/g, '.')
  value = value.split('').reduce((acc, char) => {
    if (char === '.' && acc.slice(-1) === '.') {
      return acc
    }
    return acc + char
  }, '')

  e.target.value = value
  return value
}

export const formatAmount = (value) => {
  if (value) {
    const parts = value?.toString().split('.').slice(0, 2)

    parts[0] = parts[0]
      ?.toString()
      .replace(/[^0-9]/g, '')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    if (parts[1]) {
      parts[1] = parts[1]
        ?.toString()
        .replace(/[^0-9]/g, '')
        .slice(0, 2)
    }

    return parts.join('.')
  } else if (value === 0) {
    return `${value}`
  }
}
