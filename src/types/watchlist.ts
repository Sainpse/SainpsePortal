export type WatchlistStatus = 'pending' | 'contacted' | 'joined';

export interface JoinWatchlistEntry {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  website: string;
  job_title: string;
  company: string;
  experience: string;
  service_interest: string;
  engagement_type: string;
  motivation: string;
  goals: string;
  ai_experience: string;
  projects: string;
  metadata: Record<string, unknown>;
  status: WatchlistStatus;
}
