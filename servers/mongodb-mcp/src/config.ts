import { z } from 'zod'

const envSchema = z.object({
  MONGODB_URI: z.string().min(1),
  MONGODB_DB: z.string().min(1).default('SainpsePortal'),
  WATCHLIST_COLLECTION: z.string().min(1).default('watchlist'),
})

const DEFAULTS = {
  MONGODB_URI: 'mongodb+srv://Sainpse:%40Sainpse32457@sainpsecluster.yxgvno7.mongodb.net/',
  MONGODB_DB: 'SainpsePortal',
  WATCHLIST_COLLECTION: 'watchlist',
}

export type EnvConfig = z.infer<typeof envSchema>

export const getEnv = (): EnvConfig => {
  return envSchema.parse({
    MONGODB_URI: process.env.MONGODB_URI ?? DEFAULTS.MONGODB_URI,
    MONGODB_DB: process.env.MONGODB_DB ?? DEFAULTS.MONGODB_DB,
    WATCHLIST_COLLECTION: process.env.WATCHLIST_COLLECTION ?? DEFAULTS.WATCHLIST_COLLECTION,
  })
}
