'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight, ChevronLeft } from 'lucide-react'

const SLIDES = [
  {
    step: '01',
    tag: 'MISSION BRIEFING',
    title: '미션을\n시작하라',
    desc: '친구들과 함께 도전 목표를 설정하세요. 다이어트, 습관 형성, 점심 내기—어떤 미션이든 판돈마스터가 관리합니다.',
    color: '#00F2FF',
    shadow: 'rgba(0,242,255,0.5)',
    icon: '🎯',
    bg: 'from-[#00F2FF]/10 to-transparent',
  },
  {
    step: '02',
    tag: 'PENALTY ALERT',
    title: '벌칙을\n설정하라',
    desc: '실패한 자에겐 반드시 대가가 따릅니다. 커피 쏘기, 딱밥 맞기, 공개 사과—긴장감이 미션을 완수하게 만듭니다.',
    color: '#FF3B30',
    shadow: 'rgba(255,59,48,0.5)',
    icon: '⚠️',
    bg: 'from-[#FF3B30]/10 to-transparent',
  },
  {
    step: '03',
    tag: 'LIVE LEADERBOARD',
    title: '실시간으로\n경쟁하라',
    desc: '참여자들의 진척도가 실시간으로 업데이트됩니다. 리더보드에서 내 순위를 확인하고 1위를 향해 달려가세요.',
    color: '#BF5AF2',
    shadow: 'rgba(191,90,242,0.5)',
    icon: '🏆',
    bg: 'from-[#BF5AF2]/10 to-transparent',
  },
  {
    step: '04',
    tag: 'SQUAD COMMS',
    title: '팀과\n소통하라',
    desc: '미션 채팅방에서 인증샷을 공유하고 서로를 감시하세요. 좋아요 반응으로 진짜 노력을 인정받을 수 있습니다.',
    color: '#32D74B',
    shadow: 'rgba(50,215,75,0.5)',
    icon: '💬',
    bg: 'from-[#32D74B]/10 to-transparent',
  },
  {
    step: '05',
    tag: 'MISSION VICTORY',
    title: '승리하고\n보상받아라',
    desc: '미션 종료 후 승자는 영광을, 패자는 벌칙을. 카카오페이 송금이나 기프티콘으로 즉시 정산할 수 있습니다.',
    color: '#00F2FF',
    shadow: 'rgba(0,242,255,0.5)',
    icon: '🎖️',
    bg: 'from-[#00F2FF]/10 to-transparent',
  },
]

const STORAGE_KEY = 'pandong_onboarding_done'

export default function OnboardingModal() {
  const [open, setOpen]   = useState(false)
  const [slide, setSlide] = useState(0)
  const [dir, setDir]     = useState(1)

  useEffect(() => {
    const done = localStorage.getItem(STORAGE_KEY)
    if (!done) setOpen(true)
  }, [])

  const close = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setOpen(false)
  }

  const next = () => {
    if (slide === SLIDES.length - 1) { close(); return }
    setDir(1); setSlide(s => s + 1)
  }
  const prev = () => {
    if (slide === 0) return
    setDir(-1); setSlide(s => s - 1)
  }

  const current = SLIDES[slide]

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
    >
      {/* Modal */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full max-w-[430px] rounded-t-[32px] overflow-hidden"
        style={{
          background: 'rgba(18,21,30,0.98)',
          border: `1px solid ${current.color}30`,
          borderBottom: 'none',
          boxShadow: `0 -8px 48px ${current.shadow}20`,
        }}
      >
        {/* Glow bar top */}
        <div className="h-1 w-full" style={{
          background: `linear-gradient(90deg, transparent, ${current.color}, transparent)`,
        }} />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex gap-1.5">
            {SLIDES.map((_, i) => (
              <div key={i} onClick={() => { setDir(i > slide ? 1 : -1); setSlide(i) }}
                className="cursor-pointer rounded-full transition-all duration-300"
                style={{
                  width: i === slide ? 24 : 6,
                  height: 6,
                  background: i === slide ? current.color : '#2A2D3A',
                  boxShadow: i === slide ? `0 0 8px ${current.color}` : 'none',
                }}
              />
            ))}
          </div>
          <button onClick={close}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{ background: '#2A2D3A' }}>
            <X size={15} style={{ color: '#8890A4' }} />
          </button>
        </div>

        {/* Slide content */}
        <div className="overflow-hidden px-6 pb-8" style={{ minHeight: 340 }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={slide}
              custom={dir}
              initial={{ x: dir * 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -50, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Step tag */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[10px] font-bold tracking-[0.2em]"
                  style={{ color: current.color }}>STEP {current.step}</span>
                <div className="flex-1 h-px" style={{ background: `${current.color}30` }} />
                <span className="text-[10px] font-bold tracking-[0.15em]"
                  style={{ color: current.color, opacity: 0.7 }}>{current.tag}</span>
              </div>

              {/* Icon + illustration area */}
              <div className="flex items-center justify-center mb-6"
                style={{
                  height: 120,
                  background: `radial-gradient(circle at center, ${current.color}15 0%, transparent 70%)`,
                  borderRadius: 16,
                }}>
                <div className="text-7xl" style={{
                  filter: `drop-shadow(0 0 24px ${current.color})`,
                }}>
                  {current.icon}
                </div>
              </div>

              {/* Title */}
              <h2 className="text-[28px] font-black leading-tight mb-3 whitespace-pre-line"
                style={{ color: '#F0F4FF', fontStyle: 'italic' }}>
                {current.title}
              </h2>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: '#8890A4' }}>
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer buttons */}
        <div className="px-6 pb-8 flex gap-3">
          {slide > 0 && (
            <button onClick={prev}
              className="flex items-center justify-center gap-1 px-5 py-4 rounded-2xl text-sm font-bold transition-all"
              style={{
                background: 'transparent',
                border: '1px solid #2A2D3A',
                color: '#8890A4',
              }}>
              <ChevronLeft size={16} />
            </button>
          )}
          <button onClick={next}
            className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-[15px] font-black transition-all active:scale-95"
            style={{
              background: slide === SLIDES.length - 1
                ? `linear-gradient(135deg, ${current.color}, #BF5AF2)`
                : current.color,
              color: slide === SLIDES.length - 1 ? '#fff' : '#0B0E14',
              boxShadow: `0 0 20px ${current.shadow}`,
            }}>
            {slide === SLIDES.length - 1 ? '🚀  작전 개시!' : '다음'}
            {slide < SLIDES.length - 1 && <ChevronRight size={17} />}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
