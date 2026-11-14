import { MongoClient, Collection, Document } from 'mongodb'
import { getEnv } from './config.js'

let cachedClient: MongoClient | null = null

const getMongoClient = async (): Promise<MongoClient> => {
  const { MONGODB_URI } = getEnv()
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      retryWrites: true,
    })
    await cachedClient.connect()
  }
  return cachedClient
}

export const getWatchlistCollection = async <T extends Document>(): Promise<Collection<T>> => {
  const env = getEnv()
  const client = await getMongoClient()
  return client.db(env.MONGODB_DB).collection<T>(env.WATCHLIST_COLLECTION)
}

export const closeMongoClient = async () => {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
  }
}
