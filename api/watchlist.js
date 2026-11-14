import mongoose from 'mongoose'
import { z } from 'zod'

const { MongoClient } = mongoose.mongo

const WatchlistStatusSchema = z.enum(['pending', 'contacted', 'joined'])
const MetadataSchema = z.record(z.string(), z.unknown()).default({})

const WatchlistInsertSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  email: z.string().email(),
  phone: z.string().min(3).max(50).optional(),
  website: z.string().url().optional(),
  job_title: z.string().optional(),
  company: z.string().optional(),
  experience: z.string().optional(),
  service_interest: z.string().optional(),
  engagement_type: z.string().optional(),
  motivation: z.string().optional(),
  goals: z.string().optional(),
  ai_experience: z.string().optional(),
  projects: z.string().optional(),
  metadata: MetadataSchema,
  status: WatchlistStatusSchema.default('pending'),
})

const SERVICE_LABELS = {
  modernization: 'Modernization partners',
  automation: 'Automation pilots',
  'ai-development': 'AI development drops',
  'data-science': 'Data science cohorts',
  general: 'Sainpse initiatives',
}

const DEFAULT_MONGODB_URI =
  'mongodb+srv://Sainpse:%40Sainpse32457@sainpsecluster.yxgvno7.mongodb.net/'

let cachedClient = null

async function getWatchlistCollection() {
  const uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI
  const dbName = process.env.MONGODB_DB || 'SainpsePortal'
  const collectionName = process.env.WATCHLIST_COLLECTION || 'watchlist'

  if (!cachedClient) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      retryWrites: true,
    })
    await client.connect()
    cachedClient = client
  }

  return cachedClient.db(dbName).collection(collectionName)
}

function buildSubmissionSummary(payload, insertedId) {
  const serviceInterest = payload.service_interest ?? 'general'
  const serviceLabel = SERVICE_LABELS[serviceInterest] ?? SERVICE_LABELS.general
  const submissionId = insertedId.slice(-6).toUpperCase()

  return {
    headline: `You're queued for ${serviceLabel}`,
    nextSteps:
      'We batch these signals twice a week - expect curated openings in 7-10 days.',
    serviceLabel,
    submissionId,
  }
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method === 'GET') {
    return res.status(200).json({ status: 'ok' })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  let body = req.body ?? {}
  if (typeof body === 'string') {
    try {
      body = body ? JSON.parse(body) : {}
    } catch {
      return res.status(400).json({ message: 'Invalid JSON payload' })
    }
  }

  const parsed = WatchlistInsertSchema.safeParse(body)
  if (!parsed.success) {
    return res.status(400).json({
      message: 'Validation failed',
      issues: parsed.error.flatten(),
    })
  }

  try {
    const collection = await getWatchlistCollection()
    const now = new Date()
    const { insertedId } = await collection.insertOne({
      ...parsed.data,
      created_at: now,
    })
    const insertedIdHex = insertedId.toHexString()

    return res.status(201).json({
      id: insertedIdHex,
      created_at: now.toISOString(),
      summary: buildSubmissionSummary(parsed.data, insertedIdHex),
    })
  } catch (error) {
    console.error('Failed to insert watchlist entry:', error)
    return res.status(500).json({ message: 'Failed to submit application' })
  }
}
