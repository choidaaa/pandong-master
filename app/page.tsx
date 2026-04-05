'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Flag, Zap } from 'lucide-react'

const ARENA_FEED = [
  { init: '👤', name: 'CyberHunter', action: 'Diet Mission', result: '에 성공했습니다!', pts: '+1,200', color: '#00F2FF', live: true },
  { init: '👤', name: 'NeonGhost', action: '점심 룰렛에 참여했습니다.', result: '', pts: '', color: '#BF5AF2', live: false },
  { init: '👤', name: 'VoidWalker', action: 'Daily Streak 7일을 달성했습니다.', result: '', pts: '', color: '#32D74B', live: false },
]

export default function HomePage() {
  return (
    <div className="px-4 pt-4 pb-2">
      {/* Header */}
      <header className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#00F2FF,#BF5AF2)', color: '#0B0E14', boxShadow: '0 0 16px rgba(0,242,255,.4)' }}>PM</div>
          <div>
            <p className="font-black text-base tracking-wider" style={{ color: '#F0F4FF' }}>POTMASTER</p>
            <p className="text-[9px] font-black tracking-[.2em]" style={{ color: '#4A4F62' }}>NEON OPS</p>
          </div>
        </div>
        <div className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8890A4" strokeWidth={1.8}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
        </div>
      </header>

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}
        className="rounded-3xl p-5 mb-5 relative overflow-hidden grid-bg"
        style={{ background: 'rgba(10,14,22,.9)', border: '1px solid rgba(0,242,255,.15)' }}>
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Flag size={12} style={{ color: '#00F2FF' }} />
            <span className="text-[10px] font-black tracking-[.2em]" style={{ color: '#00F2FF' }}>CURRENT OPERATIONAL STATUS</span>
          </div>
          <p className="text-[26px] font-black leading-tight mb-1" style={{ color: '#F0F4FF' }}>도전하시겠습니까?</p>
          <p className="text-[22px] font-black italic leading-tight mb-4"
            style={{ color: '#00F2FF', textShadow: '0 0 24px rgba(0,242,255,.6)' }}>CHALLENGE<br />ACCEPTED?</p>
        </div>
      </motion.div>

      {/* Mission 1 – Active */}
      <Link href="/mission/1" className="card-glow block active:scale-[.98] transition-transform mb-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-lg font-black">다이어트 미션</p>
          <span className="badge-green flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#32D74B] animate-pulse" />
            진행 중 ACTIVE
          </span>
        </div>
        <p className="text-xs mb-3" style={{ color: '#4A4F62' }}>Diet Protocol: Phase 2</p>
        <div className="flex justify-between items-baseline mb-2">
          <span className="slabel mb-0" style={{ color: '#00F2FF' }}>PROGRESS</span>
          <span className="text-2xl font-black">68%</span>
        </div>
        <div className="pt mb-2"><div className="pf" style={{ width: '68%' }} /></div>
        <div className="flex justify-between text-[11px]" style={{ color: '#4A4F62' }}>
          <span>DAY 12 OF 30</span><span>4.2KG / 6.0KG</span>
        </div>
      </Link>

      {/* Mission 2 – Pending */}
      <div className="card mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'rgba(191,90,242,.1)', border: '1px solid rgba(191,90,242,.3)' }}>🎲</div>
          <div className="flex-1">
            <p className="font-black text-base">점심 룰렛</p>
            <p className="text-xs" style={{ color: '#4A4F62' }}>Mission Stake: 5,000 POT</p>
          </div>
          <span className="badge-muted">대기 중 PENDING</span>
        </div>
        <button className="btn-purple py-3 text-sm">참여하기 JOIN NOW <Zap size={14} className="inline" /></button>
      </div>

      {/* Arena Updates */}
      <p className="slabel">ARENA UPDATES</p>
      <div className="space-y-2">
        {ARENA_FEED.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{ background: 'rgba(26,29,38,.6)', border: '1px solid #2A2D3A' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 relative"
              style={{ background: `${f.color}12`, border: `1px solid ${f.color}30` }}>
              {f.init}
              {f.live && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#32D74B] border-2 border-[#0B0E14]" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold">
                <span style={{ color: f.color }}>{f.name}</span>님이{' '}
                {f.action && <span style={{ color: '#BF5AF2' }}>{f.action}</span>}{f.result}
              </p>
              <p className="text-[10px] tracking-wider mt-0.5" style={{ color: '#4A4F62' }}>
                {i === 0 ? '2 MINUTES AGO' : i === 1 ? '15 MINUTES AGO' : '1 HOUR AGO'}
              </p>
            </div>
            {f.pts && <span className="font-black text-sm flex-shrink-0" style={{ color: '#32D74B' }}>{f.pts}</span>}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
