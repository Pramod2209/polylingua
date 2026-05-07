import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

export async function translateText(payload) {
  const { data } = await api.post('/translate/text', payload)
  return data
}

export async function analyzeBias(payload) {
  const { data } = await api.post('/analyze/bias', payload)
  return data
}

export async function localizeCurrency(payload) {
  const { data } = await api.post('/localize/currency', payload)
  return data
}

export async function localizeDate(payload) {
  const { data } = await api.post('/localize/date', payload)
  return data
}
