'use client'
import Link from 'next/link'
import { ChevronRight, Coffee, AlertTriangle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

const MOCK_MISSIONS = [
  {
    id: '1',
    emoji: '🥗',
    title: '다이어트 미션',
    description: '목표: 이번 주 2kg 감량하기. 모두가 지켜보고 있어요!',
    status: 'active' as const,
    penalty: '실패 시 스타벅스 커피 쏘기',
    penaltyLevel: 'high',
    progress: 65,
    endsIn: 'D-5',
    myRank: 2,
    emojiColor: 'bg-green-50',
  },
  {
    id: '2',
    emoji: '🍱',
    title: '점심 룰렛',
    description: '오늘의 점심 당번은 누구? 내가 아니길!',
    status: 'waiting' as const,
    penalty: '채팅에서 가위바위보',
    penaltyLevel: 'low',
    progress: 0,
    avatars: ['SJ', 'MC', '+2'],
    emojiColor: 'bg-orange-50',
  },
  {
    id: '3',
    emoji: '🧳',
    title: '여행 짐꾼',
    description: '다음 여행 미션. 이긴 사람은 편하게 쉬세요!',
    status: 'active' as const,
    penalty: '오늘 가장 많이 걸은 사람이 승리!',
    penaltyLevel: 'high',
    progress: 82,
    endsIn: '8시간 후 종료',
    myRank: 1,
    emojiColor: 'bg-blue-50',
  },
]

const FEED = [
  { id: 1, initials: 'SJ', name: 'Sarah Jenkins', action: "'심야 독서' 미션을 시작했습니다.", time: '2시간 전', color: 'bg-blue-100 text-blue-600' },
  { id: 2, initials: 'MC', name: 'Mike Chen', action: "'아침 요가' 미션에서 실패했습니다. 아쉽네요!", time: '1시간 전', color: 'bg-green-100 text-green-700' },
]

const statusLabel: Record<string, { text: string; cls: string }> = {
  active:  { text: '진행 중', cls: 'badge-green' },
  waiting: { text: '대기 중', cls: 'badge-gray' },
  completed: { text: '완료', cls: 'badge-gray' },
  failed:  { text: '실패',   cls: 'badge-red' },
}

export default function HomePage() {
  return (
    <div className="px-4 pt-3 pb-6">
      {/* Top bar */}
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary-mid flex items-center justify-center text-primary font-bold text-sm">PM</div>
          <span className="text-lg font-bold">판돈마스터</span>
        </div>
        <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center">
          <AlertTriangle size={18} className="text-primary" />
        </div>
      </header>

      {/* Hero banner */}
      <div className="bg-primary rounded-3xl p-5 mb-5 text-white">
        <p className="text-[22px] font-extrabold leading-tight mb-1.5">오늘의 미션은 무<br/>엇인가요?</p>
        <p className="text-sm opacity-85 mb-4">친구들과 새로운 미션을 시작하고<br/>벌칙을 정해보세요!</p>
        <Link href="/create"
          className="inline-flex items-center gap-2 bg-white text-primary rounded-2xl px-4 py-2.5 text-sm font-bold">
          🚀 새 미션 시작하기
        </Link>
      </div>

      {/* Active missions */}
      <div className="flex items-center gap-2 mb-3">
        <span className="badge badge-green">진행 중</span>
        <span className="text-[17px] font-bold">진행 중인 미션</span>
        <div className="flex-1" />
        <Link href="/profile/history" className="text-sm text-primary flex items-center gap-0.5">
          전체보기 <ChevronRight size={14} />
        </Link>
      </div>

      <div className="space-y-3 mb-6">
        {MOCK_MISSIONS.map(m => (
          <Link key={m.id} href={`/mission/${m.id}`} className="card block mb-0">
            <div className="flex items-center justify-between mb-2">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl', m.emojiColor)}>
                {m.emoji}
              </div>
              <span className={cn('badge', statusLabel[m.status].cls)}>{statusLabel[m.status].text}</span>
            </div>
            <p className="font-bold text-base mb-1">{m.title}</p>
            <p className="text-xs text-gray-500 mb-3">{m.description}</p>

            <div className="bg-blue-50 rounded-xl px-3 py-2 flex items-center gap-2 mb-3">
              <Coffee size={14} className="text-blue-600 shrink-0" />
              <span className="text-xs text-blue-700 font-medium flex-1">{m.penalty}</span>
              {m.penaltyLevel === 'high' && (
                <span className="badge badge-orange">높은 벌칙</span>
              )}
            </div>

            {m.progress > 0 && (
              <>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>진행도</span>
                  <div className="flex items-center gap-2">
                    {m.myRank && <span className="font-bold text-primary">나의 순위 #{m.myRank}</span>}
                    <span className="font-bold text-primary">{m.progress}%</span>
                  </div>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${m.progress}%` }} />
                </div>
              </>
            )}

            {m.status === 'waiting' && m.avatars && (
              <div className="flex items-center gap-1 mt-2">
                {m.avatars.map((a, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-semibold text-gray-500 -ml-1.5 first:ml-0 border-2 border-white">
                    {a}
                  </div>
                ))}
                <button className="btn-primary mt-2 py-2.5 text-sm rounded-xl">참여하기</button>
              </div>
            )}

            {m.endsIn && (
              <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                <Clock size={12} />
                <span>{m.endsIn}</span>
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Feed */}
      <p className="section-title">최근 피드</p>
      <div className="space-y-1">
        {FEED.map(f => (
          <div key={f.id} className="flex items-start gap-3 py-2.5">
            <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0', f.color)}>
              {f.initials}
            </div>
            <div>
              <p className="text-sm text-gray-800">
                <span className="font-bold">{f.name}</span>님이{' '}
                <span className="text-primary">{f.action.split("'")[0]}'</span>
                {f.action.includes("'") && <><span className="text-primary">{f.action.split("'")[1]}'</span>{f.action.split("'")[2]}</>}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{f.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
