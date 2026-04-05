'use client'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Share2, Download } from 'lucide-react'
import { openKakaoGift } from '@/lib/utils'

export default function ResultPage() {
  const router = useRouter()
  return (
    <div className="flex flex-col min-h-dvh">
      <header className="flex items-center gap-3 px-4 py-3 sticky top-0 z-10"
        style={{ background: 'rgba(11,14,20,.97)', borderBottom: '1px solid #2A2D3A', backdropFilter: 'blur(20px)' }}>
        <button onClick={() => router.back()}><ArrowLeft size={22} style={{ color: '#8890A4' }} /></button>
        <div>
          <p className="font-black text-sm" style={{ color: '#00F2FF' }}>NEON OPS</p>
          <p className="text-[10px] font-black tracking-widest" style={{ color: '#4A4F62' }}>MISSION COMPLETE</p>
        </div>
        <div className="ml-auto w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8890A4" strokeWidth={1.8}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-6">
        {/* Victory title */}
        <div className="text-center mb-6">
          <p className="slabel" style={{ color: '#8890A4' }}>MISSION ACCOMPLISHED</p>
          <h1 className="text-[32px] font-black italic leading-tight"
            style={{ background: 'linear-gradient(135deg,#00F2FF,#BF5AF2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            MISSION<br />VICTORY
          </h1>
        </div>

        {/* Winner */}
        <div className="card text-center mb-4"
          style={{ background: 'linear-gradient(180deg,rgba(30,20,50,.9),rgba(18,21,30,.9))', border: '1px solid rgba(191,90,242,.3)', boxShadow: '0 0 30px rgba(191,90,242,.12)' }}>
          <div className="relative inline-block mb-4">
            <div className="w-[90px] h-[90px] rounded-2xl mx-auto flex items-center justify-center text-5xl"
              style={{ background: 'linear-gradient(135deg,rgba(191,90,242,.2),rgba(0,242,255,.1))', boxShadow: '0 0 0 2px #BF5AF2, 0 0 40px rgba(191,90,242,.3)' }}>🥷</div>
            <span className="absolute -top-1 -right-1 text-[9px] font-black px-2 py-0.5 rounded-full"
              style={{ background: '#32D74B', color: '#0B0E14' }}>WINNER</span>
            <span className="absolute -top-1 -left-1 text-[8px] font-black px-1.5 py-0.5 rounded-md"
              style={{ background: 'rgba(255,255,255,.08)', border: '1px solid #2A2D3A', color: '#8890A4' }}>MVP ARCHITECT</span>
          </div>
          <p className="text-xl font-black tracking-wider mb-1">KIM NEON</p>
          <p className="text-xs mb-4" style={{ color: '#8890A4' }}>최종 승리: 89% 달성률</p>
          <div className="flex justify-center gap-3">
            {[['🎯','ACE'],['⚡','SPEED'],['🏅','SOCIAL']].map(([icon, label]) => (
              <div key={label} className="flex flex-col items-center gap-1 w-14 h-14 rounded-2xl justify-center"
                style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span className="text-[9px] font-black tracking-wider" style={{ color: '#4A4F62' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Debrief header */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-black tracking-wider" style={{ color: '#BF5AF2' }}>MISSION DEBRIEF</p>
          <p className="text-[10px] font-bold" style={{ color: '#4A4F62' }}>CODE: X-092-B</p>
        </div>

        {/* Penalty */}
        <div className="card-red mb-4">
          <p className="text-[9px] font-black tracking-[.15em] mb-2" style={{ color: '#FF3B30' }}>ELIMINATED / PENALTY</p>
          <p className="text-base font-black mb-3">벌칙자 선정</p>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>👤</div>
            <div className="flex-1">
              <p className="font-black text-sm">LEE VECTOR</p>
              <p className="text-xs font-bold" style={{ color: '#FF3B30' }}>MISSION FAILED: 42%</p>
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(255,59,48,.15)', margin: '12px 0' }} />
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: '#8890A4' }}>벌칙: 커피 쏘기</span>
            <button onClick={openKakaoGift}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black cursor-pointer"
              style={{ background: '#BF5AF2', color: '#fff', border: 'none', boxShadow: '0 0 10px rgba(191,90,242,.4)' }}>
              ☕ 기프티콘 독촉하기
            </button>
          </div>
        </div>

        {/* Reward + Share */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="card-glow" style={{ marginBottom: 0 }}>
            <p className="slabel" style={{ color: '#00F2FF' }}>REWARD POOL</p>
            <p className="text-2xl font-black">12,500 <span className="text-sm" style={{ color: '#00F2FF' }}>OPS</span></p>
            <p className="text-[10px] mt-1" style={{ color: '#4A4F62' }}>지갑으로 자동 전송됨</p>
          </div>
          <div className="card" style={{ marginBottom: 0 }}>
            <p className="slabel">SHARE INTEL</p>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
                <Share2 size={15} style={{ color: '#8890A4' }} />
              </button>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,.05)', border: '1px solid #2A2D3A' }}>
                <Download size={15} style={{ color: '#8890A4' }} />
              </button>
            </div>
          </div>
        </div>

        <button className="btn-neon mb-3" onClick={openKakaoGift}>선물함 확인하기</button>
        <button className="btn-ghost" onClick={() => router.push('/')}>홈으로 돌아가기</button>
      </div>
    </div>
  )
}
