import { FastifyPluginAsync } from 'fastify'
import { pool } from '../db/pool'

const memTrips: any[] = []

export const tripsRoutes: FastifyPluginAsync = async (fastify) => {
  const auth = { preHandler: [(fastify as any).authenticate] }

  fastify.post('/trips', auth, async (request) => {
    const user = (request as any).user as { id: string }
    const { destinationName, startDate, endDate, itineraryId, notes } = request.body as any
    const id = crypto.randomUUID()
    const trip = { id, userId: user.id, destinationName, startDate, endDate, itineraryId, notes, createdAt: new Date().toISOString() }
    try { await pool.query('INSERT INTO trips (id, user_id, destination_name, start_date, end_date, itinerary_id, notes) VALUES ($1,$2,$3,$4,$5,$6,$7)', [id, user.id, destinationName, startDate, endDate, itineraryId, notes]) }
    catch { memTrips.push(trip) }
    return trip
  })

  fastify.get('/trips', auth, async (request) => {
    const user = (request as any).user as { id: string }
    try {
      const result = await pool.query('SELECT id, user_id as "userId", destination_name as "destinationName", start_date as "startDate", end_date as "endDate", itinerary_id as "itineraryId", notes, created_at as "createdAt" FROM trips WHERE user_id = $1 ORDER BY created_at DESC', [user.id])
      return { trips: result.rows }
    } catch { return { trips: memTrips.filter(t => t.userId === user.id) } }
  })

  fastify.get('/trips/:id', auth, async (request, reply) => {
    const user = (request as any).user as { id: string }
    const { id } = request.params as { id: string }
    try {
      const result = await pool.query('SELECT * FROM trips WHERE id = $1 AND user_id = $2', [id, user.id])
      if (!result.rows[0]) return reply.code(404).send({ error: 'Not found' })
      return result.rows[0]
    } catch {
      const trip = memTrips.find(t => t.id === id && t.userId === user.id)
      if (!trip) return reply.code(404).send({ error: 'Not found' })
      return trip
    }
  })

  fastify.delete('/trips/:id', auth, async (request, reply) => {
    const user = (request as any).user as { id: string }
    const { id } = request.params as { id: string }
    try {
      const result = await pool.query('DELETE FROM trips WHERE id = $1 AND user_id = $2', [id, user.id])
      if (!(result.rowCount)) return reply.code(404).send({ error: 'Not found' })
    } catch {
      const idx = memTrips.findIndex(t => t.id === id && t.userId === user.id)
      if (idx === -1) return reply.code(404).send({ error: 'Not found' })
      memTrips.splice(idx, 1)
    }
    return reply.code(204).send()
  })

  fastify.get('/trips/:id/map', auth, async (request, reply) => {
    const user = (request as any).user as { id: string }
    const { id } = request.params as { id: string }
    try {
      const result = await pool.query('SELECT t.destination_name, i.days FROM trips t LEFT JOIN itineraries i ON t.itinerary_id = i.id WHERE t.id = $1 AND t.user_id = $2', [id, user.id])
      if (!result.rows[0]) return reply.code(404).send({ error: 'Not found' })
      const { destination_name, days } = result.rows[0]
      const features = (days || []).flatMap((day: any) => (day.activities || []).filter((a: any) => a.coordinates).map((a: any) => ({ type: 'Feature', properties: { name: a.name, date: day.date }, geometry: { type: 'Point', coordinates: [a.coordinates.lng, a.coordinates.lat] } })))
      return { type: 'FeatureCollection', properties: { tripId: id, destinationName: destination_name }, features }
    } catch { return reply.code(404).send({ error: 'Not found' }) }
  })
}
