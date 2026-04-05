'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Calendar, Users, Minus, Plus } from 'lucide-react'
import { createMission, CATEGORY_MAP, PENALTY_PRESETS, type MissionCategory } from '@/lib/data'
import { cn } from '@/lib/utils'

const CATEGORIES = Object.entries(CATEGORY_MAP).map(([key, val]) => ({
  key: key as MissionCategory, ...val,
}))

const WITNESSES = [
  { id: 'kc', initials: 'KC', color: '#00F2FF' },
  { id: 'ng', initials: 'NG', color: '#BF5AF2' },
  { id: 'vw', initials: 'VW', color: '#32D74B' },
]

const slide = {
  enter: (d: number) => ({ x: d > 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:   (d: number) => ({ x: d > 0 ? -48 : 48, opacity: 0 }),
}

export default function CreatePage() {
  const router = useRouter()
  const [category,   setCategory]   = useState<MissionCategory | ''>('')
  const [name,       setName]       = useState('')
  const [penalty,    setPenalty]    = useState('')
  const [customPen,  setCustomPen]  = useState('')
  const [witnesses,  setWitnesses]  = useState<string[]>([])
  const [verify,     setVerify]     = useState<'date' | 'count'>('date')
  const [endDate,    setEndDate]    = useState('2024.06.30')
  const [minCount,   setMinCount]   = useState(5)
  const [submitting, setSubmitting] = useState(false)
  const [errors,     setErrors]     = useState<Record<string, string>>({})

  const toggleWitness = (id: string) =>
    setWitnesses(p => p.includes(id) ? p.filter(w => w !== id) : [...p, id])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!category)          e.category = '카테고리를 선택해주세요'
    if (!name.trim())       e.name     = '미션 이름을 입력해주세요'
    if (!penalty && !customPen.trim()) e.penalty = '벌칙을 선택하거나 입력해주세요'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setSubmitting(true)
    try {
      await createMission({
        title: name,
        category: category as MissionCategory,
        penalty: customPen || penalty,
        status: 'waiting',
      })
      router.push('/')
    } catch {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-dvh">
      {/* 헤더 */}
      <header
        className="flex items-center gap-3 px-4 py-3 sticky top-0 z-10"
        style={{ background: 'rgba(11,14,20,0.97)', borderBottom: '1px solid #2A2D3A', backdropFilter: 'blur(20px)' }}
      >
        <button onClick={() => router.back()} className="p-1">
          <ArrowLeft size={22} style={{ color: '#8890A4' }} />
        </button>
        <div>
          <p className="font-black text-sm" style={{ color: '#00F2FF' }}>NEON OPS</p>
          <p className="text-[9px] font-black tracking-widest" style={{ color: '#4A4F62' }}>NEW OPERATION</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <h1 className="text-[26px] font-black mb-1">새 미션 생성</h1>
        <p className="text-sm mb-6" style={{ color: '#8890A4' }}>새로운 오퍼레이션을 설계하고 실행하십시오.</p>

        {/* ── CATEGORY ── */}
        <p className="slabel">CATEGORY_SELECT</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {CATEGORIES.map(c => {
            const on = category === c.key
            return (
              <button
                key={c.key}
                onClick={() => { setCategory(c.key); setErrors(p => ({ ...p, category: '' })) }}
                className="rounded-2xl p-5 flex flex-col items-start gap-2 transition-all active:scale-95"
                style={{
                  background: on ? `${c.color}12` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${on ? c.color : '#2A2D3A'}`,
                  boxShadow: on ? `0 0 14px ${c.color}25` : 'none',
                }}
              >
                <span style={{ fontSize: 26 }}>{c.icon}</span>
                <span className="text-sm font-black" style={{ color: on ? c.color : '#8890A4' }}>{c.label}</span>
              </button>
            )
          })}
        </div>
        {errors.category && <p className="text-xs mb-4" style={{ color: '#FF3B30' }}>{errors.category}</p>}

        {/* ── MISSION NAME ── */}
        <p className="slabel">MISSION_NAME</p>
        <input
          className="neon-input mb-1"
          style={{ marginBottom: errors.name ? 4 : 20 }}
          placeholder="미션 이름을 입력하세요"
          value={name}
          onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })) }}
          maxLength={30}
        />
        {errors.name && <p className="text-xs mb-4" style={{ color: '#FF3B30' }}>{errors.name}</p>}

        {/* ── PENALTY ── */}
        <div className="flex items-center justify-between mb-2">
          <p className="slabel mb-0">PENALTY_PROTOCOL</p>
          <span className="text-[10px] font-black tracking-wider" style={{ color: '#FF3B30' }}>
            FAILURE IS NOT AN OPTION
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {PENALTY_PRESETS.map(p => {
            const on = penalty === p
            return (
              <button
                key={p}
                onClick={() => { setPenalty(on ? '' : p); setErrors(prev => ({ ...prev, penalty: '' })) }}
                className={cn('chip', on && 'chip-on')}
              >
                {p}
              </button>
            )
          })}
        </div>
        <input
          className="neon-input mb-1"
          style={{ marginBottom: errors.penalty ? 4 : 8 }}
          placeholder="직접 입력 (선택)"
          value={customPen}
          onChange={e => { setCustomPen(e.target.value); setErrors(p => ({ ...p, penalty: '' })) }}
        />
        {errors.penalty && <p className="text-xs mb-2" style={{ color: '#FF3B30' }}>{errors.penalty}</p>}

        {/* 벌칙 안내 */}
        <div
          className="mb-6 rounded-xl"
          style={{
            borderLeft: '3px solid #BF5AF2',
            background: 'rgba(191,90,242,0.06)',
            borderRadius: '0 12px 12px 0',
            padding: '12px 14px',
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: '#8890A4' }}>
            미션 실패 시, 선택된 벌칙 프로토콜이 즉시 활성화됩니다. 참여자 전원에게 알림이 전송됩니다.
          </p>
        </div>

        {/* ── WITNESSES ── */}
        <p className="slabel">WITNESS_INVITATION</p>
        <div className="flex items-center gap-3 mb-6">
          <button
            className="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all"
            style={{ border: '2px dashed #2A2D3A', color: '#4A4F62' }}
          >
            <Plus size={18} />
          </button>
          {WITNESSES.map(w => {
            const on = witnesses.includes(w.id)
            return (
              <button
                key={w.id}
                onClick={() => toggleWitness(w.id)}
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black transition-all"
                style={{
                  background: `${w.color}18`,
                  border: `2px solid ${on ? w.color : '#2A2D3A'}`,
                  color: w.color,
                  boxShadow: on ? `0 0 10px ${w.color}40` : 'none',
                }}
              >
                {w.initials}
              </button>
            )
          })}
          <span className="text-sm font-bold" style={{ color: '#4A4F62' }}>+4</span>
        </div>

        {/* ── TERMINATION CRITERIA ── */}
        <p className="slabel">TERMINATION_CRITERIA</p>

        {/* 날짜 */}
        <div
          className="flex items-center gap-3 p-4 rounded-xl mb-3 cursor-pointer transition-all"
          onClick={() => setVerify('date')}
          style={{
            background: verify === 'date' ? 'rgba(0,242,255,0.05)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${verify === 'date' ? 'rgba(0,242,255,0.3)' : '#2A2D3A'}`,
          }}
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: verify === 'date' ? 'rgba(0,242,255,0.12)' : 'rgba(255,255,255,0.05)',
            }}
          >
            <Calendar size={16} style={{ color: verify === 'date' ? '#00F2FF' : '#4A4F62' }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black">종료 날짜 설정</p>
            <p className="text-xs" style={{ color: '#4A4F62' }}>미션이 자동 종료되는 시점</p>
          </div>
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: verify === 'date' ? '#00F2FF' : 'transparent',
              border: `2px solid ${verify === 'date' ? '#00F2FF' : '#2A2D3A'}`,
            }}
          >
            {verify === 'date' && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0B0E14" strokeWidth={3}>
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            )}
          </div>
        </div>

        <AnimatePresence>
          {verify === 'date' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="mb-3"
            >
              <input
                type="text"
                className="neon-input"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                placeholder="YYYY.MM.DD"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 인증 횟수 */}
        <div
          className="flex items-center gap-3 p-4 rounded-xl mb-3 cursor-pointer transition-all"
          onClick={() => setVerify('count')}
          style={{
            background: verify === 'count' ? 'rgba(191,90,242,0.05)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${verify === 'count' ? 'rgba(191,90,242,0.3)' : '#2A2D3A'}`,
          }}
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: verify === 'count' ? 'rgba(191,90,242,0.12)' : 'rgba(255,255,255,0.05)',
            }}
          >
            <Users size={16} style={{ color: verify === 'count' ? '#BF5AF2' : '#4A4F62' }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black">최소 인증 횟수</p>
            <p className="text-xs" style={{ color: '#4A4F62' }}>미션 성공을 위한 필수 데이터</p>
          </div>
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: verify === 'count' ? '#BF5AF2' : 'transparent',
              border: `2px solid ${verify === 'count' ? '#BF5AF2' : '#2A2D3A'}`,
            }}
          >
            {verify === 'count' && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3}>
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            )}
          </div>
        </div>

        <AnimatePresence>
          {verify === 'count' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="mb-3"
            >
              <div
                className="flex items-center justify-center gap-5 p-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #2A2D3A' }}
              >
                <button
                  onClick={e => { e.stopPropagation(); setMinCount(c => Math.max(1, c - 1)) }}
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2A2D3A' }}
                >
                  <Minus size={16} style={{ color: '#F0F4FF' }} />
                </button>
                <span className="text-2xl font-black" style={{ color: '#00F2FF', minWidth: 32, textAlign: 'center' }}>
                  {String(minCount).padStart(2, '0')}
                </span>
                <button
                  onClick={e => { e.stopPropagation(); setMinCount(c => c + 1) }}
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(0,242,255,0.1)', border: '1px solid rgba(0,242,255,0.3)' }}
                >
                  <Plus size={16} style={{ color: '#00F2FF' }} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── DEPLOY ── */}
        <div className="pt-4">
          <button
            className="btn-neon"
            onClick={handleSubmit}
            disabled={submitting}
            style={{ opacity: submitting ? 0.7 : 1 }}
          >
            {submitting ? (
              <>
                <span className="animate-spin">⚙️</span> 배포 중...
              </>
            ) : (
              'DEPLOY MISSION'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
