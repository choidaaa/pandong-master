export type MissionCategory = 'diet' | 'food' | 'travel' | 'habit'
export type MissionStatus = 'active' | 'waiting' | 'completed' | 'failed'
export type VerifyMethod = 'date' | 'manual'

export interface Profile {
  id: string
  username: string
  avatar_url: string | null
  email: string
  created_at: string
}

export interface Mission {
  id: string
  title: string
  description: string
  category: MissionCategory
  penalty: string
  status: MissionStatus
  verify_method: VerifyMethod
  ends_at: string
  created_by: string
  created_at: string
  participant_count?: number
}

export interface MissionParticipant {
  id: string
  mission_id: string
  user_id: string
  start_value: number
  current_value: number
  target_value: number
  progress: number
  joined_at: string
  profile?: Profile
}

export interface Message {
  id: string
  mission_id: string
  user_id: string
  content: string
  image_url: string | null
  created_at: string
  profile?: Profile
}

export interface LeaderboardEntry extends MissionParticipant {
  rank: number
  profile: Profile
}
