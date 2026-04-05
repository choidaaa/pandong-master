'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const CHATS = [
  {
    id: '1', icon: '🏃', iconBg: 'bg-blue-100',
    title: '다이어트 챌린지', time: '오후 2:45',
    preview: '오늘 점심 식단 인증하...', unread: 3,
    badges: [{ text: '진행 중', cls: 'badge-green' }, { text: '12명 참여 중', cls: 'badge-gray' }],
    live: true,
  },
  {
    id: '2', icon: '🍱', iconBg: 'bg-orange-100',
    title: '점심 룰렛', time: '오전 11:30',
    preview: '메뉴 결정됐습니다! 태국...', unread: 9,
  },
  {
    id: '3', icon: '🧳', iconBg: 'bg-purple-100',
    title: '여행 짐 들기', time: '이제',
    preview: '김민수님이 미션을 완료했습...',
    badges: [{ text: '완료', cls: 'badge-orange' }],
  },
  {
    id: '4', icon: '🚶', iconBg: 'bg-green-100',
    title: '매일 만보 걷기', time: '토요일',
    preview: '발바닥에 불날 것 같아요...', unread: 1,
  },
  {
    id: '5', icon: '⛰️', iconBg: 'bg-teal-100',
    title: '주말 등산 크루', time: '10월 22일',
    preview: '이번 주 북한산 코스 확인해주...',
  },
]

export default function ChatPage() {
  const [tab, setTab] = useState<'mission' | 'dm'>('mission')

  return (
    <div className="px-4 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-primary">채</div>
          <span className="text-xl font-bold">채팅</span>
        </div>
        <Search size={22} className="text-gray-400" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {(['mission', 'dm'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-2.5 rounded-full text-sm font-bold transition-all',
              tab === t ? 'bg-primary text-white' : 'bg-blue-50 text-gray-400'
            )}>
            {t === 'mission' ? '미션 채팅' : '개인 채팅'}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-2">
        {CHATS.map(c => (
          <Link key={c.id} href={`/chat/${c.id}`}
            className="card flex items-center gap-3 mb-0 active:bg-gray-50">
            {/* Icon */}
            <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center text-2xl relative shrink-0', c.iconBg)}>
              {c.icon}
              {c.live && (
                <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className="font-bold text-sm truncate">{c.title}</p>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span className="text-xs text-gray-400">{c.time}</span>
                  {c.unread && (
                    <span className="min-w-[20px] h-5 bg-primary text-white text-[11px] font-bold rounded-full flex items-center justify-center px-1.5">
                      {c.unread > 9 ? '9+' : c.unread}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-400 truncate mb-1.5">{c.preview}</p>
              {c.badges && (
                <div className="flex gap-1.5">
                  {c.badges.map((b, i) => (
                    <span key={i} className={cn('badge text-[10px]', b.cls)}>{b.text}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
