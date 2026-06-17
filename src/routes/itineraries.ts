import { FastifyPluginAsync } from 'fastify'
import { pool } from '../db/pool'
import axios from 'axios'

const CHAT_URL = process.env.CHAT_SERVICE_URL || 'http://localhost:3001'

function fallbackDays(destinationName: string, startDate: string, endDate: string) {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const n = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000))
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(start); d.setDate(start.getDate() + i)
    return {
      date: d.toISOString().slice(0, 10),
      activities: [
        { time: '09:00', name: 'Morning exploration', description: 'Discover the local highlights', location: destinationName, estimatedCost: 30 },
        { time: '13:00', name: 'Local lunch', description: 'Try the local cuisine', location: 'City centre', estimatedCost: 25 },
        { time: '15:00', name: 'Afternoon sightseeing', description: 'Visit key attractions', location: destinationName, estimatedCost: 20 },
        { time: '19:00', name: 'Dinner', description: 'Evening dining', location: destinationName, estimatedCost: 45 },
      ],
      accommodation: 'Central hotel in ' + destinationName,
      transportTips: 'Use public transit or walk where possible',
    }
  })
}

export const itinerariesRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post('/itineraries', async (request, reply) => {
    const { destinationName, startDate, endDate, preferences = [] } = request.body as any
    if (!destinationName || !startDate || !endDate) return reply.code(400).send({ error: 'destinationName, startDate, endDate required' })
    let days: any[] = []
    try {
      const resp = await axios.post(CHAT_URL + '/api/chat/itinerary', { destinationName, startDate, endDate, preferences }, { timeout: 30000 })
      days = resp.data.days || fallbackDays(destinationName, startDate, endDate)
    } catch { days = fallbackDays(destinationName, startDate, endDate) }
    const id = crypto.randomUUID()
    try { await pool.query('INSERT INTO itineraries (id, destination_name, start_date, end_date, days) VALUES ($1,$2,$3,$4,$5)', [id, destinationName, startDate, endDate, JSON.stringify(days)]) } catch {}
    return { id, destinationName, startDate, endDate, days }
  })

  fastify.get('/itineraries/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    try {
      const result = await pool.query('SELECT * FROM itineraries WHERE id = $1', [id])
      if (!result.rows[0]) return reply.code(404).send({ error: 'Not found' })
      const r = result.rows[0]
      return { id: r.id, destinationName: r.destination_name, startDate: r.start_date, endDate: r.end_date, days: r.days }
    } catch { return reply.code(404).send({ error: 'Not found' }) }
  })
}
