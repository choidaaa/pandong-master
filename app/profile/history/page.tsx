'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'success' | 'fail'

const HISTORY = [
  { id: 'r1', emoji: '🏆', bg: 'bg-green-50',  title: '이번 주 저축 챌린지', period: '2024년 10월 14일 ~ 10월 21일', status: 'success' as const, badge: '성공',   badgeCls: 'badge-green', result: '우승 · 100% 달성',   resultColor: 'text-primary', progress: 100 },
  { id: 'm1', emoji: '🥗', bg: 'bg-blue-50',   title: '다이어트 미션',       period: '2024년 10월 17일 ~ 10월 24일', status: 'active'  as const, badge: '진행 중', badgeCls: 'badge-blue',  result: '',                  resultColor: '',             progress: 65 },
  { id: 'm2', emoji: '🍱', bg: 'bg-red-50',    title: '점심 룰렛',           period: '2024년 10월 10일 ~ 10월 11일', status: 'fail'    as const, badge: '실패',   badgeCls: 'badge-red',   result: '벌칙: 점심 쏘기 이행 완료', resultColor: 'text-red-500', progress: 30 },
  { id: 'm3', emoji: '✈️', bg: 'bg-purple-50', title: '여행 짐 들기',        period: '2024년 9월 20일 ~ 9월 22일',   status: 'success' as const, badge: '완료',   badgeCls: 'badge-gray',  result: '4명 참여 · 2위',    resultColor: 'text-gray-500',progress: 80 },
  { id: 'm4', emoji: '🚶', bg: 'bg-green-50',  title: '매일 만보 걷기',      period: '2024년 9월 1일 ~ 9월 30일',    status: 'success' as const, badge: '성공',   badgeCls: 'badge-green', result: '우승 · 30일 연속 달성', resultColor: 'text-primary', progress: 100 },
]

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all',     label: '전체' },
  { key: 'success', label: '성공' },
  { key: 'fail',    label: '실패' },
]

export default function HistoryPage() {
  const router = useRouter()
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = HISTORY.filter(h =>
    filter === 'all' ? true
    : filter === 'success' ? ['success', 'active'].includes(h.status)
    : h.status === 'fail'
  )

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} className="text-gray-800" />
        </button>
        <p className="font-bold text-base">미션 내역</p>
      </header>

      <div className="px-4 pt-4 pb-6">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-5">
          {FILTERS.map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-bold transition-all',
                filter === f.key ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'
              )}>
              {f.label}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-3">
          {filtered.map(h => (
            <Link key={h.id}
              href={h.id.startsWith('r') ? `/profile/history/${h.id}` : '#'}
              className="card flex gap-3 items-center mb-0 active:bg-gray-50">
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0', h.bg)}>
                {h.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="font-bold text-sm truncate">{h.title}</p>
                  <span className={cn('badge ml-2 shrink-0', h.badgeCls)}>{h.badge}</span>
                </div>
                <p className="text-xs text-gray-400 mb-1.5">{h.period}</p>
                {h.status === 'active' ? (
                  <div className="flex items-center gap-2">
                    <div className="progress-track flex-1">
                      <div className="progress-fill" style={{ width: `${h.progress}%` }} />
                    </div>
                    <span className="text-xs font-bold text-primary">{h.progress}%</span>
                  </div>
                ) : (
                  <p className={cn('text-xs font-semibold', h.resultColor)}>{h.result}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
