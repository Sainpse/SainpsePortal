import { ObjectId, type Sort } from 'mongodb'
import { getWatchlistCollection } from '../mongoClient.js'
import {
  AggregateArgsSchema,
  CountArgsSchema,
  DeleteArgsSchema,
  FindArgsSchema,
  UpdateArgsSchema,
  WatchlistInsertSchema,
  WatchlistInsertInput,
} from '../schemas/watchlist.js'

const normalizeDocument = (doc: Record<string, unknown>) => {
  if (!doc) return doc
  const { _id, ...rest } = doc
  return {
    id: _id instanceof ObjectId ? _id.toHexString() : _id,
    ...rest,
  }
}

export const ensureWatchlistCollection = async () => {
  const collection = await getWatchlistCollection()
  await collection.createIndex({ email: 1 }, { name: 'email_idx', unique: false })
  await collection.createIndex({ created_at: -1 }, { name: 'created_at_idx' })
  return {
    collection: collection.collectionName,
    database: collection.dbName,
  }
}

const SERVICE_LABELS: Record<string, string> = {
  modernization: 'Modernization partners',
  automation: 'Automation pilots',
  'ai-development': 'AI development drops',
  'data-science': 'Data science cohorts',
  general: 'Sainpse initiatives',
}

type SubmissionSummary = {
  headline: string
  nextSteps: string
  serviceLabel: string
  submissionId: string
}

const buildSubmissionSummary = (payload: WatchlistInsertInput, insertedId: string): SubmissionSummary => {
  const serviceInterest = payload.service_interest ?? 'general'
  const serviceLabel = SERVICE_LABELS[serviceInterest] ?? SERVICE_LABELS.general
  const submissionId = insertedId.slice(-6).toUpperCase()

  return {
    headline: `You're queued for ${serviceLabel}`,
    nextSteps: 'We batch these signals twice a week - expect curated openings in 7-10 days.',
    serviceLabel,
    submissionId,
  }
}

export const insertWatchlistEntry = async (input: WatchlistInsertInput) => {
  const parsed = WatchlistInsertSchema.parse(input)
  const collection = await getWatchlistCollection()
  const now = new Date()
  const { insertedId } = await collection.insertOne({
    ...parsed,
    created_at: now,
  })
  const insertedIdHex = insertedId.toHexString()
  return {
    insertedId: insertedIdHex,
    created_at: now.toISOString(),
    summary: buildSubmissionSummary(parsed, insertedIdHex),
  }
}

export const findWatchlistEntries = async (rawArgs: unknown) => {
  const args = FindArgsSchema.parse(rawArgs)
  const collection = await getWatchlistCollection()
  const cursor = collection
    .find(args.filter, {
      projection: args.projection,
      sort: args.sort as Sort | undefined,
      skip: args.skip,
      limit: args.limit,
    })
  const docs = await cursor.toArray()
  return {
    documents: docs.map((doc) => normalizeDocument(doc as Record<string, unknown>)),
    total: docs.length,
  }
}

export const updateWatchlistEntries = async (rawArgs: unknown) => {
  const args = UpdateArgsSchema.parse(rawArgs)
  const collection = await getWatchlistCollection()
  const result = args.many
    ? await collection.updateMany(args.filter, args.update, args.options)
    : await collection.updateOne(args.filter, args.update, args.options)

  return {
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
    upsertedId: result.upsertedId ? (result.upsertedId as ObjectId).toHexString() : null,
  }
}

export const deleteWatchlistEntries = async (rawArgs: unknown) => {
  const args = DeleteArgsSchema.parse(rawArgs)
  const collection = await getWatchlistCollection()
  const result = args.many
    ? await collection.deleteMany(args.filter)
    : await collection.deleteOne(args.filter)

  return {
    deletedCount: result.deletedCount,
  }
}

export const aggregateWatchlistEntries = async (rawArgs: unknown) => {
  const args = AggregateArgsSchema.parse(rawArgs)
  const collection = await getWatchlistCollection()
  const docs = await collection.aggregate(args.pipeline, args.options).toArray()
  return {
    documents: docs.map((doc) => normalizeDocument(doc as Record<string, unknown>)),
    total: docs.length,
  }
}

export const countWatchlistEntries = async (rawArgs: unknown) => {
  const args = CountArgsSchema.parse(rawArgs)
  const collection = await getWatchlistCollection()
  const count = await collection.countDocuments(args.filter)
  return { count }
}
