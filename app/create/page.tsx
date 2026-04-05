'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Users, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { key: 'diet',   emoji: '💙', label: '다이어트 & 건강', bg: 'bg-blue-50' },
  { key: 'food',   emoji: '🍴', label: '점심 & 음식',     bg: 'bg-orange-50' },
  { key: 'travel', emoji: '✈️', label: '여행 & 즐거움',   bg: 'bg-green-50' },
  { key: 'habit',  emoji: '⚡', label: '데일리 습관',     bg: 'bg-yellow-50' },
]
const PENALTIES = ['커피 쏘기', '점심 쏘기', '딱밥 맞기', '가방 들어주기', '벌금 3만원']
const FRIENDS = [
  { id: 'al', initials: 'AL', name: 'Alex',   color: 'bg-blue-100 text-blue-600' },
  { id: 'jo', initials: 'JO', name: 'Jordan', color: 'bg-green-100 text-green-700' },
  { id: 'mi', initials: 'MI', name: 'Mike',   color: 'bg-gray-100 text-gray-500' },
  { id: 'sa', initials: 'SA', name: 'Sarah',  color: 'bg-purple-100 text-purple-600', selected: true },
]
const TOTAL_STEPS = 5

const variants = {
  enter:  (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:   (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
}

export default function CreatePage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [dir, setDir]   = useState(1)

  const [category,   setCategory]   = useState('')
  const [missionName, setMissionName] = useState('')
  const [penalty,    setPenalty]    = useState('커피 쏘기')
  const [friends,    setFriends]    = useState<string[]>(['sa'])
  const [verify,     setVerify]     = useState<'date' | 'manual'>('date')

  const goNext = () => { setDir(1);  setStep(s => Math.min(s + 1, TOTAL_STEPS - 1)) }
  const goPrev = () => { setDir(-1); setStep(s => Math.max(s - 1, 0)) }

  const toggleFriend = (id: string) =>
    setFriends(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])

  const handleSubmit = async () => {
    // Supabase insert would go here
    router.push('/')
  }

  const steps = [
    /* Step 0 — category */
    <div key="cat" className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">어떤 도전을<br/>해볼까요?</h2>
        <p className="text-sm text-gray-500">목표에 맞는 카테고리를 선택하세요.</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map(c => (
          <button key={c.key} onClick={() => setCategory(c.key)}
            className={cn(
              'rounded-2xl p-4 flex flex-col items-start gap-2 border-[1.5px] transition-all active:scale-95',
              category === c.key
                ? 'border-primary bg-blue-50'
                : 'border-gray-200 bg-white'
            )}>
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-lg', c.bg)}>{c.emoji}</div>
            <span className="text-sm font-semibold text-gray-900">{c.label}</span>
          </button>
        ))}
      </div>
    </div>,

    /* Step 1 — mission name */
    <div key="name" className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">미션 이름을<br/>정해보세요</h2>
        <p className="text-sm text-gray-500">나중에 수정할 수 있어요.</p>
      </div>
      <div>
        <label className="text-sm font-bold text-gray-800 block mb-2">미션 이름</label>
        <input value={missionName} onChange={e => setMissionName(e.target.value)}
          placeholder="예: 일주일 동안 야식 금지"
          className="w-full border-[1.5px] border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition-colors" />
      </div>
      <div>
        <label className="text-sm font-bold text-gray-800 block mb-2">벌칙 선택하기</label>
        <div className="flex items-center justify-between mb-3">
          <span />
          <span className="badge badge-orange">실패 시 벌칙</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PENALTIES.map(p => (
            <button key={p} onClick={() => setPenalty(p)}
              className={cn('chip', penalty === p && 'chip-selected')}>
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>,

    /* Step 2 — invite */
    <div key="invite" className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">증인을<br/>초대하세요</h2>
        <p className="text-sm text-gray-500">함께 도전할 친구를 선택하세요.</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold">증인 초대하기</span>
        <button className="text-sm text-primary font-semibold">추가 +</button>
      </div>
      <div className="flex gap-4">
        {FRIENDS.map(f => (
          <button key={f.id} onClick={() => toggleFriend(f.id)} className="flex flex-col items-center gap-1">
            <div className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all',
              friends.includes(f.id)
                ? 'border-primary ring-2 ring-primary/30 ' + f.color
                : 'border-transparent ' + f.color
            )}>
              {f.initials}
            </div>
            <span className={cn('text-xs', friends.includes(f.id) ? 'text-primary font-semibold' : 'text-gray-500')}>
              {f.name}
            </span>
          </button>
        ))}
      </div>
    </div>,

    /* Step 3 — deadline */
    <div key="deadline" className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">언제<br/>끝날까요?</h2>
        <p className="text-sm text-gray-500">종료 방식을 선택하세요.</p>
      </div>
      <div className="space-y-3">
        {([
          { key: 'date', Icon: Calendar, title: '날짜 및 시간', sub: '다음 주 일요일 오후 11:59까지' },
          { key: 'manual', Icon: Users, title: '직접 확인', sub: '초대된 친구들이 확인' },
        ] as const).map(opt => (
          <button key={opt.key} onClick={() => setVerify(opt.key)}
            className={cn(
              'w-full flex items-center gap-3 p-4 rounded-xl border-[1.5px] transition-all',
              verify === opt.key ? 'border-primary bg-blue-50' : 'border-gray-200 bg-white'
            )}>
            <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
              verify === opt.key ? 'bg-primary-light' : 'bg-gray-100')}>
              <opt.Icon size={18} className={verify === opt.key ? 'text-primary' : 'text-gray-400'} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold">{opt.title}</p>
              <p className="text-xs text-gray-400">{opt.sub}</p>
            </div>
            <div className={cn(
              'w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center',
              verify === opt.key ? 'bg-primary border-primary' : 'border-gray-300'
            )}>
              {verify === opt.key && <Check size={12} className="text-white" />}
            </div>
          </button>
        ))}
        {verify === 'manual' && (
          <p className="text-xs text-primary font-medium px-1">
            ⚠️ 참여자 전원 동의 시 미션이 종료됩니다.
          </p>
        )}
      </div>
    </div>,

    /* Step 4 — confirm */
    <div key="confirm" className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">이대로<br/>시작할까요?</h2>
        <p className="text-sm text-gray-500">내용을 확인 후 미션을 시작하세요.</p>
      </div>
      <div className="card divide-y divide-gray-50">
        {[
          ['카테고리', CATEGORIES.find(c => c.key === category)?.label || '미선택'],
          ['미션명',   missionName || '(미입력)'],
          ['벌칙',     penalty],
          ['증인',     `${friends.length}명`],
          ['종료 방식', verify === 'date' ? '날짜 및 시간' : '직접 확인'],
          ['종료일',   '2025년 7월 31일'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-2.5 text-sm">
            <span className="text-gray-400">{k}</span>
            <span className="font-semibold text-gray-900">{v}</span>
          </div>
        ))}
      </div>
    </div>,
  ]

  return (
    <div className="flex flex-col min-h-dvh px-4 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => step === 0 ? router.push('/') : goPrev()}
          className="w-8 h-8 flex items-center justify-center">
          <X size={20} className="text-gray-400" />
        </button>
        <div className="flex-1 flex flex-col items-center">
          <div className="flex gap-1.5 mb-1">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div key={i} className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i < step ? 'bg-primary w-6' : i === step ? 'bg-primary w-6' : 'bg-gray-200 w-4'
              )} />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-medium">{step + 1} / {TOTAL_STEPS} 단계</span>
        </div>
        <div className="w-8" />
      </div>

      {/* Animated step content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={step} custom={dir} variants={variants}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}>
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CTA button */}
      <div className="pt-4">
        {step < TOTAL_STEPS - 1 ? (
          <button className="btn-primary" onClick={goNext}>다음으로</button>
        ) : (
          <button className="btn-primary" onClick={handleSubmit}>🚀 미션 시작하기</button>
        )}
        <p className="text-xs text-gray-400 text-center mt-2">약속은 성공을 위한 첫 번째 단계입니다</p>
      </div>
    </div>
  )
}
