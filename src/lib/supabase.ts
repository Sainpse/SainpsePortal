import { createClient } from '@supabase/supabase-js'
import { JoinApplication } from '../types/join'

const DEFAULT_SUPABASE_URL = 'http://127.0.0.1:54321'
const DEFAULT_SUPABASE_ANON_KEY = 'local-dev-placeholder'

function resolveSupabaseUrl(raw?: string): string {
  const candidate = raw?.trim()
  if (!candidate) return DEFAULT_SUPABASE_URL
  try {
    const parsed = new URL(candidate)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return candidate
    }
  } catch {
    // Fallback when env var is a placeholder or missing protocol
  }
  return DEFAULT_SUPABASE_URL
}

const supabaseUrl = resolveSupabaseUrl(import.meta.env.VITE_SUPABASE_URL)
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || DEFAULT_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

type JoinApplicationInput = Omit<JoinApplication, 'id' | 'created_at' | 'status'>
export async function submitJoinApplication(data: JoinApplicationInput): Promise<JoinApplication> {
  const { data: result, error } = await supabase
    .from('join_applications')
    .insert([{ ...data, status: 'pending' }])
    .select('*')
    .single()

  if (error) throw error
  return result
}

export async function getJoinApplications(): Promise<JoinApplication[]> {
  const { data, error } = await supabase
    .from('join_applications')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}
