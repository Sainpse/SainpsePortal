export interface JoinApplication {
  id: number
  created_at: string
  full_name: string
  email: string
  phone: string
  website: string
  job_title: string
  company: string
  experience: string
  skills: string[]
  service_interest: string
  engagement_type: string
  motivation: string
  goals: string
  ai_experience: string
  projects: string
  status: 'pending' | 'approved' | 'rejected'
}
