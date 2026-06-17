import { FastifyPluginAsync } from 'fastify'
import { pool } from '../db/pool'

const MOCK_DESTINATIONS = [
  { id: '1', name: 'Paris', description: 'City of Light', country: 'France', region: 'Europe', type: 'city', coordinates: { lat: 48.8566, lng: 2.3522 } },
  { id: '2', name: 'Tokyo', description: 'Neon metropolis meets ancient tradition', country: 'Japan', region: 'Asia', type: 'city', coordinates: { lat: 35.6762, lng: 139.6503 } },
  { id: '3', name: 'Bali', description: 'Island paradise with temples and rice terraces', country: 'Indonesia', region: 'Asia', type: 'island', coordinates: { lat: -8.3405, lng: 115.0920 } },
  { id: '4', name: 'New York', description: 'The city that never sleeps', country: 'USA', region: 'Americas', type: 'city', coordinates: { lat: 40.7128, lng: -74.0060 } },
  { id: '5', name: 'Rome', description: 'Eternal city of history and cuisine', country: 'Italy', region: 'Europe', type: 'city', coordinates: { lat: 41.9028, lng: 12.4964 } },
  { id: '6', name: 'Machu Picchu', description: 'Ancient Incan citadel in the Andes', country: 'Peru', region: 'Americas', type: 'landmark', coordinates: { lat: -13.1631, lng: -72.5450 } },
]

export const destinationsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/destinations/search', async (request) => {
    const { q = '', country, type, page = '1', limit = '20' } = (request.query as any)
    const pageNum = Math.max(1, parseInt(page))
    const limitNum = Math.min(100, parseInt(limit))
    const offset = (pageNum - 1) * limitNum
    try {
      const params: (string | number)[] = ['%' + q + '%']
      let where = '(name ILIKE $1 OR description ILIKE $1 OR country ILIKE $1)'
      if (country) { params.push(country); where += ' AND country = $' + params.length }
      if (type) { params.push(type); where += ' AND type = $' + params.length }
      params.push(limitNum, offset)
      const result = await pool.query(
        'SELECT id, name, description, country, region, type, lat, lng, image_url as "imageUrl" FROM destinations WHERE ' + where + ' ORDER BY name LIMIT $' + (params.length - 1) + ' OFFSET $' + params.length,
        params
      )
      const rows = result.rows.map((r: any) => ({ ...r, coordinates: r.lat ? { lat: r.lat, lng: r.lng } : undefined }))
      return { destinations: rows, page: pageNum, limit: limitNum }
    } catch {
      const filtered = MOCK_DESTINATIONS.filter(d =>
        (!q || d.name.toLowerCase().includes(q.toLowerCase()) || d.country.toLowerCase().includes(q.toLowerCase()) || (d.description || '').toLowerCase().includes(q.toLowerCase())) &&
        (!country || d.country === country) &&
        (!(type as any) || d.type === type)
      )
      return { destinations: filtered.slice(offset, offset + limitNum), page: pageNum, limit: limitNum }
    }
  })

  fastify.get('/destinations/:id/geo', async (request, reply) => {
    const { id } = request.params as { id: string }
    try {
      const result = await pool.query('SELECT id, name, lat, lng FROM destinations WHERE id = $1', [id])
      if (!result.rows[0]) return reply.code(404).send({ error: 'Not found' })
      const { id: rid, name, lat, lng } = result.rows[0]
      return { type: 'Feature', properties: { id: rid, name }, geometry: { type: 'Point', coordinates: [lng, lat] } }
    } catch {
      const d = MOCK_DESTINATIONS.find(x => x.id === id)
      if (!d) return reply.code(404).send({ error: 'Not found' })
      return { type: 'Feature', properties: { id: d.id, name: d.name }, geometry: { type: 'Point', coordinates: [d.coordinates.lng, d.coordinates.lat] } }
    }
  })
}
