import Fastify from 'fastify'
import cors from '@fastify/cors'
import { WatchlistInsertSchema } from './schemas/watchlist.js'
import { insertWatchlistEntry } from './services/watchlistService.js'

const PORT = Number(process.env.PORT ?? process.env.WATCHLIST_API_PORT ?? 8787)
const HOST = process.env.HOST ?? '0.0.0.0'

const server = Fastify({
  logger: true,
})

await server.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(',').map((value) => value.trim()).filter(Boolean) ?? true,
})

server.get('/health', async () => ({ status: 'ok' }))

server.post('/watchlist', async (request, reply) => {
  const parsed = WatchlistInsertSchema.safeParse(request.body)
  if (!parsed.success) {
    return reply.status(400).send({
      message: 'Validation failed',
      issues: parsed.error.flatten(),
    })
  }

  try {
    const result = await insertWatchlistEntry(parsed.data)
    return reply.status(201).send({
      id: result.insertedId,
      created_at: result.created_at,
      summary: result.summary,
    })
  } catch (error) {
    request.log.error({ err: error }, 'Failed to insert watchlist entry')
    return reply.status(500).send({ message: 'Failed to submit application' })
  }
})

const start = async () => {
  try {
    await server.listen({ port: PORT, host: HOST })
    server.log.info(`Watchlist API listening on http://${HOST}:${PORT}`)
  } catch (error) {
    server.log.error(error)
    process.exit(1)
  }
}

start()
