'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, AlertTriangle, BarChart2, Send, Camera } from 'lucide-react'

const LB = [
  { rank: '01', init: 'K', name: 'Kim_Cyber', val: '-3.4kg', me: false, color: '#00F2FF' },
  { rank: '02', init: '나', name: '나 (You)',  val: '-1.2kg', me: true,  color: '#00F2FF' },
  { rank: '03', init: 'L', name: 'Lee_Void',  val: '-0.9kg', me: false, color: '#8890A4' },
]

export default function MissionDetailPage() {
  const router = useRouter()
  const [msg, setMsg] = useState('')
  const [msgs, setMsgs] = useState([
    { me: false, init: 'K', text: '오늘 오운완! 다들 화이팅합시다. -3kg 가즈아!', color: '#00F2FF' },
    { me: true,  init: '나', text: '벌칙 경고 떴네요… 무서워서라도 닭가슴살 먹습니다 ㅠㅠ', color: '#00F2FF' },
  ])

  const send = () => {
    if (!msg.trim()) return
    setMsgs(p => [...p, { me: true, init: '나', text: msg.trim(), color: '#00F2FF' }])
    setMsg('')
  }

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 sticky top-0 z-10"
        style={{ background: 'rgba(11,14,20,.97)', borderBottom: '1px solid #2A2D3A', backdropFilter: 'blur(20px)' }}>
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} style={{ color: '#8890A4' }} />
        </button>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
          style={{ background: 'rgba(0,242,255,.1)', border: '1px solid rgba(0,242,255,.2)' }}>🤖</div>
        <div>
          <p className="font-black text-sm" style={{ color: '#00F2FF' }}>NEON OPS</p>
          <p className="text-[10px] font-black tracking-wider" style={{ color: '#32D74B' }}>MISSION: ACTIVE</p>
        </div>
        <div className="ml-auto w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8890A4" strokeWidth={1.8}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4">
        {/* Title */}
        <p className="slabel">ACTIVE OPERATION</p>
        <h1 className="text-[26px] font-black mb-2">제로-중력 다이어트</h1>
        <div className="flex gap-2 mb-5">
          <span className="badge-green flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#32D74B]" />LIVE NOW</span>
          <span className="badge-muted">DAY 12 / 30</span>
        </div>

        {/* Status */}
        <div className="card-glow mb-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="slabel" style={{ color: '#4A4F62' }}>CURRENT STATUS</p>
              <p className="text-[30px] font-black" style={{ color: '#00F2FF', textShadow: '0 0 20px rgba(0,242,255,.5)' }}>1.2 KG 감량함</p>
            </div>
            <div className="text-right">
              <p className="slabel">TARGET</p>
              <p className="text-lg font-black">5.0 KG</p>
            </div>
          </div>
          <div className="pt mb-2"><div className="pf" style={{ width: '24%' }} /></div>
          <div className="flex justify-between text-[11px]" style={{ color: '#4A4F62' }}>
            <span>PHASE COMPLETION: 24%</span>
            <span style={{ color: '#00F2FF' }}>IN PROGRESS</span>
          </div>
        </div>

        {/* Penalty Alert */}
        <div className="card-red mb-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={14} style={{ color: '#FF3B30' }} />
            <span className="text-[10px] font-black tracking-wider" style={{ color: '#FF3B30' }}>벌칙 경고 (PENALTY ALERT)</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: '#8890A4' }}>
            다음 24시간 내에 식단 인증 실패 시{' '}
            <span style={{ color: '#FF3B30', fontWeight: 700 }}>'한겨울 냉수마찰'</span>{' '}
            벌칙이 확정됩니다. 시스템이 당신의 게으름을 감지했습니다.
          </p>
        </div>

        {/* Leaderboard */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BarChart2 size={16} style={{ color: '#BF5AF2' }} />
            <span className="font-black text-sm">실시간 리더보드</span>
          </div>
          <span className="badge-muted">TOP 3 OPERATORS</span>
        </div>
        <div className="card mb-4" style={{ padding: '10px' }}>
          {LB.map(r => (
            <div key={r.rank} className={`flex items-center gap-3 p-3 rounded-2xl mb-1.5 ${r.me ? '' : ''}`}
              style={r.me
                ? { background: 'rgba(0,242,255,.06)', border: '1px solid rgba(0,242,255,.2)' }
                : { background: 'rgba(255,255,255,.03)' }}>
              <span className="text-xs font-black w-6" style={{ color: r.me ? '#00F2FF' : '#4A4F62' }}>{r.rank}</span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black"
                style={r.me
                  ? { background: 'rgba(0,242,255,.15)', border: '2px solid #00F2FF', boxShadow: '0 0 8px rgba(0,242,255,.3)', color: '#00F2FF' }
                  : { background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A', color: '#8890A4' }}>
                {r.init}
              </div>
              <span className="flex-1 text-sm font-bold" style={{ color: r.me ? '#00F2FF' : '#F0F4FF' }}>{r.name}</span>
              <span className="text-sm font-black" style={{ color: r.me ? '#00F2FF' : '#8890A4' }}>{r.val}</span>
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="flex items-center justify-between mb-3">
          <span className="font-black text-sm">💬 수다 박스 (COMMS)</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#32D74B] animate-pulse" />
            <span className="text-[10px] font-black" style={{ color: '#32D74B' }}>LIVE CHAT</span>
          </div>
        </div>
        <div className="card mb-3" style={{ padding: '12px' }}>
          <div className="flex flex-col gap-3 mb-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-2 items-end ${m.me ? 'flex-row-reverse' : ''}`}>
                {!m.me && (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                    style={{ background: `${m.color}18`, border: `1px solid ${m.color}30`, color: m.color }}>{m.init}</div>
                )}
                <div className={m.me ? 'chat-me' : 'chat-other'}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={msg} onChange={e => setMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              className="neon-input flex-1" style={{ borderRadius: '99px', padding: '9px 14px' }}
              placeholder="메시지를 입력하세요..." />
            <button onClick={send} className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: '#00F2FF', border: 'none', boxShadow: '0 0 10px rgba(0,242,255,.4)' }}>
              <Send size={14} style={{ color: '#0B0E14' }} />
            </button>
          </div>
        </div>

        {/* CTA */}
        <button className="btn-neon">
          <Camera size={18} />
          오늘의 미션 인증하기
        </button>
      </div>
    </div>
  )
}
