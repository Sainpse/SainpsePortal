import test from 'node:test'
import assert from 'node:assert/strict'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { closeMongoClient } from '../src/mongoClient'
import {
  aggregateWatchlistEntries,
  countWatchlistEntries,
  deleteWatchlistEntries,
  findWatchlistEntries,
  insertWatchlistEntry,
  updateWatchlistEntries,
  ensureWatchlistCollection,
} from '../src/services/watchlistService'

const sampleEntry = {
  full_name: 'Test User',
  email: 'test@sainpse.dev',
  service_interest: 'automation',
  engagement_type: 'collaboration',
  motivation: 'Testing the MCP server',
  goals: 'Validate data flow',
  ai_experience: 'Intermediate',
  metadata: {
    source: 'unit-test',
  },
}

test('watchlist CRUD + aggregate flow', async (t) => {
  const mongoServer = await MongoMemoryServer.create()
  process.env.MONGODB_URI = mongoServer.getUri()
  process.env.MONGODB_DB = 'SainpsePortal'
  process.env.WATCHLIST_COLLECTION = 'watchlist'

  await ensureWatchlistCollection()

  const insertResult = await insertWatchlistEntry(sampleEntry)
  assert.ok(insertResult.insertedId)

  const findResult = await findWatchlistEntries({
    filter: { email: sampleEntry.email },
    limit: 5,
    skip: 0,
  })
  assert.equal(findResult.total, 1)
  assert.equal(findResult.documents[0]?.email, sampleEntry.email)

  const updateResult = await updateWatchlistEntries({
    filter: { email: sampleEntry.email },
    update: { $set: { status: 'contacted' } },
    many: false,
  })
  assert.equal(updateResult.modifiedCount, 1)

  const aggregateResult = await aggregateWatchlistEntries({
    pipeline: [
      { $match: { email: sampleEntry.email } },
      { $project: { email: 1, status: 1, _id: 0 } },
    ],
  })
  assert.equal(aggregateResult.total, 1)
  assert.equal(aggregateResult.documents[0]?.status, 'contacted')

  const countResult = await countWatchlistEntries({ filter: {} })
  assert.equal(countResult.count, 1)

  const deleteResult = await deleteWatchlistEntries({
    filter: { email: sampleEntry.email },
    many: false,
  })
  assert.equal(deleteResult.deletedCount, 1)

  await closeMongoClient()
  await mongoServer.stop()
})
