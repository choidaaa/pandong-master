// ─── 타입 정의 ───────────────────────────────────────────
export type MissionCategory = 'diet' | 'food' | 'travel' | 'habit'
export type MissionStatus   = 'active' | 'waiting' | 'completed' | 'failed'

export interface Mission {
  id: string
  title: string
  description: string
  category: MissionCategory
  penalty: string
  penaltyLevel: 'low' | 'normal' | 'high'
  status: MissionStatus
  progress: number        // 0-100
  myRank: number | null
  totalParticipants: number
  endsAt: string          // ISO date string
  createdAt: string
}

export interface FriendProgress {
  id: string
  name: string
  initials: string
  avatarColor: string
  missionTitle: string
  progress: number
  status: MissionStatus
  updatedAt: string
}

// ─── Mock 데이터 (향후 API 호출로 교체) ─────────────────
// API 연동 시 아래 함수들을 실제 fetch 로직으로 교체하면 됩니다.

export async function getMyMissions(): Promise<Mission[]> {
  // TODO: return await fetch('/api/missions/my').then(r => r.json())
  return MY_MISSIONS_MOCK
}

export async function getFriendsProgress(): Promise<FriendProgress[]> {
  // TODO: return await fetch('/api/missions/friends').then(r => r.json())
  return FRIENDS_PROGRESS_MOCK
}

export async function createMission(data: Partial<Mission>): Promise<Mission> {
  // TODO: return await fetch('/api/missions', { method: 'POST', body: JSON.stringify(data) }).then(r => r.json())
  console.log('Creating mission:', data)
  return { ...MY_MISSIONS_MOCK[0], id: Date.now().toString(), ...data } as Mission
}

// ─── Mock 실제 데이터 ────────────────────────────────────
export const MY_MISSIONS_MOCK: Mission[] = [
  {
    id: '1',
    title: '다이어트 미션',
    description: '이번 주 2kg 감량. 모두가 지켜보고 있다.',
    category: 'diet',
    penalty: '실패 시 스타벅스 커피 쏘기',
    penaltyLevel: 'high',
    status: 'active',
    progress: 68,
    myRank: 2,
    totalParticipants: 4,
    endsAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '점심 룰렛',
    description: '오늘의 점심 당번은 누구?',
    category: 'food',
    penalty: '점심 한 끼 쏘기',
    penaltyLevel: 'normal',
    status: 'waiting',
    progress: 0,
    myRank: null,
    totalParticipants: 4,
    endsAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
]

export const FRIENDS_PROGRESS_MOCK: FriendProgress[] = [
  { id: 'f1', name: 'Kim_Cyber',   initials: 'KC', avatarColor: '#00F2FF', missionTitle: '다이어트 미션', progress: 85, status: 'active', updatedAt: '2시간 전' },
  { id: 'f2', name: 'NeonGhost',   initials: 'NG', avatarColor: '#BF5AF2', missionTitle: '점심 룰렛',     progress: 40, status: 'active', updatedAt: '5시간 전' },
  { id: 'f3', name: 'VoidWalker',  initials: 'VW', avatarColor: '#32D74B', missionTitle: '다이어트 미션', progress: 30, status: 'active', updatedAt: '1일 전' },
]

// ─── 유틸리티 ────────────────────────────────────────────
export function getDaysLeft(endsAt: string): string {
  const diff = new Date(endsAt).getTime() - Date.now()
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
  if (days <= 0) return '종료'
  if (days === 1) return 'D-1'
  return `D-${days}`
}

export const CATEGORY_MAP: Record<MissionCategory, { label: string; icon: string; color: string }> = {
  diet:   { label: '다이어트',  icon: '⚡', color: '#00F2FF' },
  food:   { label: '점심/음식', icon: '🍴', color: '#BF5AF2' },
  travel: { label: '여행',      icon: '✈️', color: '#32D74B' },
  habit:  { label: '습관 형성', icon: '✨', color: '#FF3B30' },
}

export const PENALTY_PRESETS = ['커피 쏘기', '밥값 내기', '딱밥 맞기', '가방 들기', '공개 사과']
