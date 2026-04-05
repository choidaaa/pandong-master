'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Flag, Clock, Shield, TrendingUp, Plus } from 'lucide-react'
import {
  getMyMissions, getFriendsProgress,
  getDaysLeft, CATEGORY_MAP,
  type Mission, type FriendProgress,
} from '@/lib/data'

/* ── 상단 헤더 ─────────────────────────────────────────── */
function Topbar() {
  return (
    <header className="flex items-center justify-between px-4 pt-4 pb-3">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
          style={{
            background: 'linear-gradient(135deg,#00F2FF,#BF5AF2)',
            color: '#0B0E14',
            boxShadow: '0 0 16px rgba(0,242,255,0.4)',
          }}
        >
          PM
        </div>
        <div>
          <p className="font-black text-base tracking-wider" style={{ color: '#F0F4FF' }}>
            POTMASTER
          </p>
          <p className="text-[9px] font-black tracking-[0.2em]" style={{ color: '#4A4F62' }}>
            NEON OPS
          </p>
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
  )
}

/* ── 미션 카드 ──────────────────────────────────────────── */
function MissionCard({ m }: { m: Mission }) {
  const cat = CATEGORY_MAP[m.category]
  const daysLeft = getDaysLeft(m.endsAt)
  const isActive = m.status === 'active'

  return (
    <Link href={`/mission/${m.id}`} className="block active:scale-[0.98] transition-transform">
      <div
        className="rounded-2xl p-4 mb-3"
        style={{
          background: 'rgba(26,29,38,0.85)',
          border: `1px solid ${isActive ? 'rgba(0,242,255,0.2)' : '#2A2D3A'}`,
          backdropFilter: 'blur(8px)',
          boxShadow: isActive ? '0 0 20px rgba(0,242,255,0.06)' : 'none',
        }}
      >
        {/* 카드 헤더 */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${cat.color}14`, border: `1px solid ${cat.color}30` }}
            >
              {cat.icon}
            </div>
            <div>
              <p className="font-black text-sm" style={{ color: '#F0F4FF' }}>{m.title}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: isActive ? '#32D74B' : '#BF5AF2',
                    boxShadow: `0 0 4px ${isActive ? '#32D74B' : '#BF5AF2'}`,
                  }}
                />
                <span
                  className="text-[10px] font-black tracking-widest"
                  style={{ color: isActive ? '#32D74B' : '#BF5AF2' }}
                >
                  {isActive ? 'ACTIVE' : 'PENDING'}
                </span>
              </div>
            </div>
          </div>
          {daysLeft !== '종료' && (
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-lg flex-shrink-0"
              style={{ background: 'rgba(255,59,48,0.1)', border: '1px solid rgba(255,59,48,0.3)' }}
            >
              <Clock size={10} style={{ color: '#FF3B30' }} />
              <span className="text-[10px] font-bold" style={{ color: '#FF3B30' }}>{daysLeft}</span>
            </div>
          )}
        </div>

        {/* 설명 */}
        <p className="text-xs mb-3" style={{ color: '#8890A4' }}>{m.description}</p>

        {/* 벌칙 */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl mb-3"
          style={{ background: 'rgba(255,59,48,0.07)', border: '1px solid rgba(255,59,48,0.2)' }}
        >
          <Shield size={12} style={{ color: '#FF3B30', flexShrink: 0 }} />
          <span className="text-xs font-medium flex-1" style={{ color: '#FF6B6B' }}>{m.penalty}</span>
          <span
            className="text-[9px] font-black px-1.5 py-0.5 rounded"
            style={{ background: 'rgba(255,59,48,0.2)', color: '#FF3B30' }}
          >
            {m.penaltyLevel.toUpperCase()}
          </span>
        </div>

        {/* 진행도 */}
        {m.progress > 0 && (
          <>
            <div className="flex justify-between items-center mb-1.5">
              <div className="flex items-center gap-1">
                <TrendingUp size={11} style={{ color: '#00F2FF' }} />
                <span className="text-[10px] font-black tracking-wider" style={{ color: '#4A4F62' }}>
                  PROGRESS
                </span>
              </div>
              <div className="flex items-center gap-3">
                {m.myRank && (
                  <span className="text-[10px] font-black" style={{ color: '#BF5AF2' }}>
                    RANK #{m.myRank}
                  </span>
                )}
                <span
                  className="text-sm font-black"
                  style={{ color: '#00F2FF', textShadow: '0 0 10px rgba(0,242,255,0.6)' }}
                >
                  {m.progress}%
                </span>
              </div>
            </div>
            <div className="pt"><div className="pf" style={{ width: `${m.progress}%` }} /></div>
          </>
        )}

        {/* 대기 중 */}
        {m.status === 'waiting' && (
          <button
            className="btn-purple mt-3 py-2.5 text-sm rounded-xl"
            onClick={e => e.preventDefault()}
          >
            참여하기 JOIN NOW ⚡
          </button>
        )}
      </div>
    </Link>
  )
}

/* ── 친구 진행도 카드 ────────────────────────────────────── */
function FriendCard({ f }: { f: FriendProgress }) {
  return (
    <div
      className="flex items-center gap-3 px-3 py-3 rounded-xl mb-2"
      style={{ background: 'rgba(26,29,38,0.6)', border: '1px solid #2A2D3A' }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
        style={{ background: `${f.avatarColor}18`, border: `1px solid ${f.avatarColor}30`, color: f.avatarColor }}
      >
        {f.initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-bold" style={{ color: f.avatarColor }}>{f.name}</p>
          <span className="text-[10px] font-black" style={{ color: '#4A4F62' }}>{f.updatedAt}</span>
        </div>
        <p className="text-[11px] mb-1.5 truncate" style={{ color: '#8890A4' }}>{f.missionTitle}</p>
        <div className="flex items-center gap-2">
          <div className="pt flex-1"><div className="pf" style={{ width: `${f.progress}%` }} /></div>
          <span className="text-[11px] font-black flex-shrink-0" style={{ color: '#00F2FF' }}>
            {f.progress}%
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── 빈 화면 ─────────────────────────────────────────────── */
function EmptyMissions() {
  return (
    <div className="empty-state">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5"
        style={{ background: 'rgba(0,242,255,0.06)', border: '1px solid rgba(0,242,255,0.15)' }}
      >
        🎯
      </div>
      <p className="font-black text-base mb-2" style={{ color: '#F0F4FF' }}>
        참여 중인 미션이 없습니다
      </p>
      <p className="text-sm mb-6" style={{ color: '#4A4F62' }}>
        첫 미션을 만들어보세요!
      </p>
      <Link href="/create" className="btn-neon" style={{ width: 'auto', padding: '12px 28px' }}>
        <Plus size={16} />
        첫 미션 만들기
      </Link>
    </div>
  )
}

/* ── 홈 페이지 ───────────────────────────────────────────── */
export default function HomePage() {
  const [missions, setMissions]   = useState<Mission[]>([])
  const [friends,  setFriends]    = useState<FriendProgress[]>([])
  const [loading,  setLoading]    = useState(true)

  useEffect(() => {
    Promise.all([getMyMissions(), getFriendsProgress()]).then(([m, f]) => {
      setMissions(m)
      setFriends(f)
      setLoading(false)
    })
  }, [])

  return (
    <div className="px-4 pb-2">
      <Topbar />

      {/* ── 히어로 ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-5 mb-5 relative overflow-hidden grid-bg"
        style={{ background: 'rgba(10,14,22,0.9)', border: '1px solid rgba(0,242,255,0.12)' }}
      >
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Flag size={11} style={{ color: '#00F2FF' }} />
            <span className="text-[10px] font-black tracking-[0.2em]" style={{ color: '#00F2FF' }}>
              CURRENT OPERATIONAL STATUS
            </span>
          </div>
          <p className="text-[24px] font-black leading-tight mb-1" style={{ color: '#F0F4FF' }}>
            도전하시겠습니까?
          </p>
          <p
            className="text-[20px] font-black italic leading-tight mb-4"
            style={{ color: '#00F2FF', textShadow: '0 0 24px rgba(0,242,255,0.6)' }}
          >
            CHALLENGE<br />ACCEPTED?
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-sm transition-all active:scale-95"
            style={{ background: '#00F2FF', color: '#0B0E14', boxShadow: '0 0 16px rgba(0,242,255,0.5)' }}
          >
            ⚡ 새 미션 시작하기
          </Link>
        </div>
      </motion.div>

      {/* ── 나의 미션 ── */}
      <div className="flex items-center justify-between mb-3">
        <p className="slabel mb-0">// MY MISSIONS</p>
        <Link href="/profile/history" className="text-[11px] font-black" style={{ color: '#00F2FF' }}>
          전체보기 →
        </Link>
      </div>

      <AnimatePresence>
        {loading ? (
          <div className="space-y-3 mb-5">
            {[1, 2].map(i => (
              <div key={i} className="card h-36 animate-pulse" style={{ background: 'rgba(26,29,38,0.4)' }} />
            ))}
          </div>
        ) : missions.length === 0 ? (
          <EmptyMissions />
        ) : (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="space-y-0 mb-5"
          >
            {missions.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <MissionCard m={m} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 친구 진행도 ── */}
      {!loading && friends.length > 0 && (
        <>
          <p className="slabel">// FRIENDS&apos; PROGRESS</p>
          <div className="mb-4">
            {friends.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <FriendCard f={f} />
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
