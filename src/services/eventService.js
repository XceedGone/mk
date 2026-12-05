import { api, useMock } from './api'
import { events } from '@/data/mock'

export const eventService = {
  async getUpcoming(limit = 2) {
    if (useMock) return events.slice(0, limit)
    return api(`/events/upcoming?limit=${limit}`)
  },
}
