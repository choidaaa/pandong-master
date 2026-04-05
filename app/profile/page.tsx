'use client'
import Link from 'next/link'
import { ChevronRight, Trophy, Heart, Settings, FileText } from 'lucide-react'

const MENU = [
  { href: '/profile/history', Icon: FileText,  label: '미션 내역',   sub: '참여한 모든 미션 기록',  bg: 'bg-blue-50',   color: 'text-primary' },
  { href: '/profile/badges',  Icon: Trophy,    label: '획득한 배지', sub: '꾸준한 저축왕 외 7개',   bg: 'bg-green-50',  color: 'text-green-600' },
  { href: '/profile/friends', Icon: Heart,     label: '친구 관리',   sub: '함께하는 친구 24명',      bg: 'bg-orange-50', color: 'text-orange-500' },
  { href: '/profile/settings',Icon: Settings,  label: '설정',        sub: '알림, 계정, 개인정보',    bg: 'bg-gray-100',  color: 'text-gray-500' },
]

export default function ProfilePage() {
  return (
    <div className="px-4 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xl font-bold">My Profile</span>
      </div>

      {/* Profile card */}
      <div className="card text-center mb-5">
        <div className="w-20 h-20 rounded-full bg-primary-mid flex items-center justify-center text-3xl font-extrabold text-primary mx-auto mb-3">나</div>
        <p className="text-lg font-extrabold">Kim Min-su</p>
        <p className="text-sm text-gray-400 mt-1">minsu@example.com</p>
        <div className="flex justify-center gap-8 mt-4 pt-4 border-t border-gray-50">
          {[
            { val: 12, label: '참여 미션', color: 'text-primary' },
            { val: 8,  label: '미션 성공', color: 'text-green-600' },
            { val: 3,  label: '벌칙 이행', color: 'text-orange-500' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className={`text-2xl font-extrabold ${s.color}`}>{s.val}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="card divide-y divide-gray-50 p-0 overflow-hidden">
        {MENU.map(({ href, Icon, label, sub, bg, color }) => (
          <Link key={href} href={href}
            className="flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 transition-colors">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
              <Icon size={18} className={color} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{label}</p>
              <p className="text-xs text-gray-400">{sub}</p>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </Link>
        ))}
      </div>
    </div>
  )
}
