'use client'
import Link from 'next/link'
import { ChevronRight, Trophy, Heart, Settings, FileText } from 'lucide-react'

const STATS = [
  { val: 12, label: '참여 미션', color: '#00F2FF' },
  { val: 8,  label: '미션 성공', color: '#32D74B' },
  { val: 3,  label: '벌칙 이행', color: '#FF3B30' },
]

const MENU = [
  { href: '/profile/history', Icon: FileText, label: '미션 내역',   sub: '참여한 모든 미션 기록',  bg: 'rgba(0,242,255,0.08)',   color: '#00F2FF' },
  { href: '#',               Icon: Trophy,   label: '획득한 배지', sub: '꾸준한 저축왕 외 7개',   bg: 'rgba(50,215,75,0.08)',   color: '#32D74B' },
  { href: '#',               Icon: Heart,    label: '친구 관리',   sub: '함께하는 친구 24명',      bg: 'rgba(191,90,242,0.08)', color: '#BF5AF2' },
  { href: '#',               Icon: Settings, label: '설정',        sub: '알림, 계정, 개인정보',    bg: 'rgba(255,255,255,0.04)', color: '#8890A4' },
]

export default function ProfilePage() {
  return (
    <div className="px-4 pt-4 pb-2">
      <p className="text-xl font-black mb-5" style={{ color: '#F0F4FF' }}>프로필</p>

      {/* 프로필 카드 */}
      <div className="card text-center mb-5">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black mx-auto mb-3"
          style={{ background: 'rgba(0,242,255,0.1)', border: '1px solid rgba(0,242,255,0.25)', color: '#00F2FF', boxShadow: '0 0 20px rgba(0,242,255,0.15)' }}
        >
          나
        </div>
        <p className="text-lg font-black mb-0.5">Kim Min-su</p>
        <p className="text-sm mb-5" style={{ color: '#4A4F62' }}>minsu@example.com</p>
        <div className="flex justify-center gap-8 pt-4" style={{ borderTop: '1px solid #2A2D3A' }}>
          {STATS.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.val}</p>
              <p className="text-xs mt-0.5" style={{ color: '#4A4F62' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 메뉴 */}
      <div className="card p-0 overflow-hidden" style={{ padding: 0 }}>
        {MENU.map(({ href, Icon, label, sub, bg, color }, i) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 px-4 py-3.5 transition-all active:opacity-70"
            style={{ borderBottom: i < MENU.length - 1 ? '1px solid #2A2D3A' : 'none' }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: bg }}
            >
              <Icon size={18} style={{ color }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-black" style={{ color: '#F0F4FF' }}>{label}</p>
              <p className="text-xs mt-0.5" style={{ color: '#4A4F62' }}>{sub}</p>
            </div>
            <ChevronRight size={16} style={{ color: '#2A2D3A' }} />
          </Link>
        ))}
      </div>
    </div>
  )
}
