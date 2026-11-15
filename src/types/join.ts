export type PresenceChannelType = 'website' | 'social' | 'whatsapp-google' | 'offline-cipc';

export type ProofItemType =
  | 'live-work'
  | 'cipc-reg'
  | 'client-ref'
  | 'deck-drive'
  | 'file-upload'
  | 'trade-sample';

export interface ProofVaultItem {
  id: string;
  type: ProofItemType;
  label: string;
  value: string;
  secondaryValue?: string;
  fileName?: string;
  fileSize?: number;
  fileDataUrl?: string;
}

export interface JoinApplication {
  id: number;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  website: string;
  job_title: string;
  company: string;
  experience: string;
  skills: string[];
  service_interest: string;
  engagement_type: string;
  motivation: string;
  goals: string;
  ai_experience: string;
  projects: string;
  metadata?: Record<string, unknown>;
  status: 'pending' | 'approved' | 'rejected';
}
