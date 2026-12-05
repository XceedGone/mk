import { api, useMock } from './api'
import { gallery } from '@/data/mock'

export const galleryService = {
  async getFeatured(limit = 3) {
    if (useMock) return gallery.slice(0, limit)
    return api(`/gallery?featured=1&limit=${limit}`)
  },
}
