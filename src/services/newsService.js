import { api, useMock } from './api'
import { news } from '@/data/mock'

export const newsService = {
  async getLatest(limit = 3) {
    if (useMock) return news.slice(0, limit)
    return api(`/news?limit=${limit}`)
  },
}
