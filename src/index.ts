import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import { destinationsRoutes } from './routes/destinations'
import { itinerariesRoutes } from './routes/itineraries'
import { tripsRoutes } from './routes/trips'

const server = Fastify({ logger: true })
server.register(cors, { origin: process.env.CORS_ORIGIN || '*' })
server.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' })
server.decorate('authenticate', async (request: any, reply: any) => {
  try { await request.jwtVerify() } catch { reply.code(401).send({ error: 'Unauthorized' }) }
})
server.get('/health', async () => ({ status: 'ok' }))
server.register(destinationsRoutes, { prefix: '/api' })
server.register(itinerariesRoutes, { prefix: '/api' })
server.register(tripsRoutes, { prefix: '/api' })
server.listen({ port: parseInt(process.env.PORT || '3000'), host: '0.0.0.0' })
  .then(() => server.log.info('API started'))
  .catch(err => { server.log.error(err); process.exit(1) })
