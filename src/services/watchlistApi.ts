import type { JoinWatchlistEntry } from '@/types/watchlist'

const WATCHLIST_API_URL = import.meta.env.VITE_WATCHLIST_API_URL ?? '/api/watchlist'

type WatchlistSubmitPayload = Omit<JoinWatchlistEntry, 'id' | 'created_at' | 'status' | 'metadata'> & {
  metadata?: Record<string, unknown>
}

export interface WatchlistSubmissionSummary {
  headline: string
  nextSteps: string
  serviceLabel: string
  submissionId: string
}

interface WatchlistApiResponse {
  id: string
  created_at: string
  summary: WatchlistSubmissionSummary
}

export async function submitWatchlistEntry(payload: WatchlistSubmitPayload): Promise<WatchlistApiResponse> {
  const response = await fetch(WATCHLIST_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      metadata: payload.metadata ?? {},
      status: 'pending',
    }),
  })

  let result: unknown
  try {
    result = await response.json()
  } catch {
    result = null
  }

  if (!response.ok) {
    const message = typeof result === 'object' && result && 'message' in result ? (result as { message: string }).message : 'Failed to submit application'
    throw new Error(message)
  }

  return result as WatchlistApiResponse
}
