import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  aggregateWatchlistEntries,
  countWatchlistEntries,
  deleteWatchlistEntries,
  ensureWatchlistCollection,
  findWatchlistEntries,
  insertWatchlistEntry,
  updateWatchlistEntries,
} from './services/watchlistService.js'
import {
  AggregateArgsSchema,
  CountArgsSchema,
  DeleteArgsSchema,
  FindArgsSchema,
  UpdateArgsSchema,
  WatchlistInsertSchema,
} from './schemas/watchlist.js'
import { closeMongoClient } from './mongoClient.js'

const server = new McpServer({
  name: 'SainpseMongoWatchlist',
  version: '0.1.0',
})

server.registerTool('watchlist.ensure', {
  title: 'Ensure watchlist collection',
  description: 'Creates indexes and ensures the watchlist collection exists',
}, async () => {
  const summary = await ensureWatchlistCollection()
  return {
    content: [
      {
        type: 'text' as const,
        text: `Collection ${summary.collection} in database ${summary.database} is ready.`,
      },
    ],
    structuredContent: summary,
  }
})

server.registerTool('watchlist.insert', {
  title: 'Insert watchlist entry',
  description: 'Insert a new join-watchlist entry into MongoDB',
  inputSchema: WatchlistInsertSchema,
}, async (args) => {
  const result = await insertWatchlistEntry(WatchlistInsertSchema.parse(args))
  return {
    content: [
      {
        type: 'text' as const,
        text: `Inserted entry ${result.insertedId}`,
      },
    ],
    structuredContent: result,
  }
})

server.registerTool('watchlist.find', {
  title: 'Query watchlist entries',
  description: 'Run a filtered query against the watchlist collection',
  inputSchema: FindArgsSchema,
}, async (args) => {
  const result = await findWatchlistEntries(args)
  return {
    content: [
      {
        type: 'text' as const,
        text: `Returned ${result.total} documents`,
      },
    ],
    structuredContent: result,
  }
})

server.registerTool('watchlist.update', {
  title: 'Update watchlist entries',
  description: 'Update one or more documents with MongoDB update syntax',
  inputSchema: UpdateArgsSchema,
}, async (args) => {
  const result = await updateWatchlistEntries(args)
  return {
    content: [
      {
        type: 'text' as const,
        text: `Matched ${result.matchedCount} / Modified ${result.modifiedCount}`,
      },
    ],
    structuredContent: result,
  }
})

server.registerTool('watchlist.delete', {
  title: 'Delete watchlist entries',
  description: 'Delete one or many documents based on a filter',
  inputSchema: DeleteArgsSchema,
}, async (args) => {
  const result = await deleteWatchlistEntries(args)
  return {
    content: [
      {
        type: 'text' as const,
        text: `Deleted ${result.deletedCount} documents`,
      },
    ],
    structuredContent: result,
  }
})

server.registerTool('watchlist.aggregate', {
  title: 'Aggregate over watchlist',
  description: 'Run an aggregation pipeline against the watchlist documents',
  inputSchema: AggregateArgsSchema,
}, async (args) => {
  const result = await aggregateWatchlistEntries(args)
  return {
    content: [
      {
        type: 'text' as const,
        text: `Aggregation returned ${result.total} documents`,
      },
    ],
    structuredContent: result,
  }
})

server.registerTool('watchlist.count', {
  title: 'Count watchlist entries',
  description: 'Count documents that match a given filter',
  inputSchema: CountArgsSchema,
}, async (args) => {
  const result = await countWatchlistEntries(args)
  return {
    content: [
      {
        type: 'text' as const,
        text: `Counted ${result.count} documents`,
      },
    ],
    structuredContent: result,
  }
})

const transport = new StdioServerTransport()

async function main() {
  await ensureWatchlistCollection().catch(() => undefined)
  await server.connect(transport)
}

main().catch(async (error) => {
  console.error('[MCP] Fatal error', error)
  await closeMongoClient()
  process.exit(1)
})

process.on('SIGINT', async () => {
  await closeMongoClient()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  await closeMongoClient()
  process.exit(0)
})
