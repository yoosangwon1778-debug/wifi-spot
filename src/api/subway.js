import axios from 'axios'

const BASE_URL = 'http://swopenapi.seoul.go.kr/api/subway'

export const fetchArrivals = async (apiName) => {
  const key = import.meta.env.VITE_SUBWAY_API_KEY
  const url = `${BASE_URL}/${key}/json/realtimeStationArrival/0/40/${encodeURIComponent(apiName)}`

  const res = await axios.get(url)
  const data = res.data

  if (data.errorMessage && data.errorMessage.code === 'INFO-200') {
    return []
  }

  if (!data.realtimeArrivalList) {
    throw new Error(data.message || '도착 정보를 불러오지 못했어요')
  }

  return data.realtimeArrivalList
}
