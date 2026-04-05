'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const FILTERS = ['모든 채팅', '진행 중', '팀 미션', '긴급 작전']

const CHANNELS = [
  {
    id: '1', icon: '🌐', color: '#00F2FF',
    title: '신주쿠 데이터 허브 탈환', time: '14:22',
    preview: 'Alpha-7: 현재 게이트 3번 진입 완료...',
    members: 24, unread: 12, live: true, stake: 'HIGH STAKES',
  },
  {
    id: '2', icon: '🌃', color: '#BF5AF2',
    title: '네온 소셜: 야간 레이스', time: '12:05',
    preview: 'Specter: 오늘 밤 11시, 제3구역 터널...',
    members: 156, unread: 3, live: true, stake: null,
  },
  {
    id: '3', icon: '🔧', color: '#8890A4',
    title: '하드웨어 복구 지원팀', time: '어제',
    preview: '시스템 최적화가 완료되었습니다. 새...',
    members: 8, unread: 0, live: false, stake: null,
  },
  {
    id: '4', icon: '🌍', color: '#32D74B',
    title: '글로벌 작전 상황실', time: '어제',
    preview: 'HQ: 새로운 글로벌 미션이 활성화되...',
    members: 1200, unread: 1, live: false, stake: null,
  },
]

export default function SocialPage() {
  const [filter, setFilter] = useState('모든 채팅')
  const [query, setQuery]   = useState('')

  const filtered = CHANNELS.filter(c =>
    (filter === '모든 채팅' || (filter === '진행 중' && c.live)) &&
    (!query || c.title.includes(query) || c.preview.includes(query))
  )

  return (
    <div className="px-4 pt-4 pb-2">
      {/* 헤더 */}
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#00F2FF,#BF5AF2)', color: '#0B0E14', boxShadow: '0 0 16px rgba(0,242,255,0.4)' }}
          >
            PM
          </div>
          <div>
            <p className="font-black text-base tracking-wider" style={{ color: '#F0F4FF' }}>POTMASTER</p>
            <p className="text-[9px] font-black tracking-[0.2em]" style={{ color: '#4A4F62' }}>SOCIAL HUB</p>
          </div>
        </div>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2A2D3A' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8890A4" strokeWidth={1.8}>
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </div>
      </header>

      {/* 검색 */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl mb-4"
        style={{ background: 'rgba(26,29,38,0.8)', border: '1px solid #2A2D3A' }}
      >
        <Search size={16} style={{ color: '#4A4F62', flexShrink: 0 }} />
        <input
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: '#F0F4FF' }}
          placeholder="채널 및 미션 검색..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {/* 필터 탭 */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="flex-shrink-0 px-3.5 py-2 rounded-full text-xs font-black transition-all"
            style={
              filter === f
                ? { background: '#00F2FF', color: '#0B0E14', boxShadow: '0 0 10px rgba(0,242,255,0.4)' }
                : { background: 'rgba(255,255,255,0.04)', border: '1px solid #2A2D3A', color: '#4A4F62' }
            }
          >
            {f}
          </button>
        ))}
      </div>

      {/* 채널 목록 헤더 */}
      <div className="flex items-center justify-between mb-3">
        <p className="slabel mb-0">ACTIVE CHANNELS</p>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#32D74B] animate-pulse" />
          <span className="text-[10px] font-black" style={{ color: '#32D74B' }}>LIVE</span>
        </div>
      </div>

      {/* 채널 카드 */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p className="text-base font-black mb-2" style={{ color: '#F0F4FF' }}>채널을 찾을 수 없습니다</p>
            <p className="text-sm" style={{ color: '#4A4F62' }}>다른 검색어를 입력해 보세요</p>
          </div>
        ) : (
          filtered.map(c => (
            <Link key={c.id} href={`/chat/${c.id}`}
              className="flex gap-3 items-center p-4 rounded-2xl transition-all active:scale-[0.98]"
              style={{
                background: 'rgba(26,29,38,0.85)',
                border: `1px solid ${c.live ? `${c.color}25` : '#2A2D3A'}`,
                boxShadow: c.live ? `0 0 16px ${c.color}08` : 'none',
              }}
            >
              {/* 아이콘 */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: `${c.color}10`, border: `1px solid ${c.color}20` }}
                >
                  {c.icon}
                </div>
                {c.unread > 0 && (
                  <div
                    className="absolute -bottom-1 -right-1 min-w-[20px] h-5 rounded-full flex items-center justify-center text-[10px] font-black px-1.5"
                    style={{
                      background: c.live ? '#00F2FF' : '#BF5AF2',
                      color: '#0B0E14',
                      border: '2px solid #0B0E14',
                    }}
                  >
                    {c.unread > 9 ? '9+' : c.unread}
                  </div>
                )}
              </div>

              {/* 내용 */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-black text-sm truncate" style={{ color: c.live ? c.color : '#F0F4FF' }}>
                    {c.title}
                  </p>
                  <span className="text-[11px] ml-2 flex-shrink-0" style={{ color: '#4A4F62' }}>{c.time}</span>
                </div>
                <p className="text-xs mb-2 truncate" style={{ color: '#4A4F62' }}>{c.preview}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px]" style={{ color: '#4A4F62' }}>
                    👥 {c.members >= 1000 ? `${(c.members / 1000).toFixed(1)}K` : c.members} MEMBERS
                  </span>
                  {c.stake && (
                    <span className="badge-red" style={{ fontSize: 9 }}>{c.stake}</span>
                  )}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
