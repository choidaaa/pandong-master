'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const PARTICIPANTS = [
  { rank: 1, initials: 'SJ', name: 'Sarah J.',  sub: '2시간 전 업데이트', progress: 100, color: 'bg-green-100 text-green-700', tag: 'GOAL REACHED! 🏁', tagCls: 'bg-green-100 text-green-700' },
  { rank: 2, initials: 'MV', name: 'Marcus V.', sub: '5시간 전 업데이트', progress: 75,  color: 'bg-blue-100 text-blue-600',  tag: '0.5kg 남음',       tagCls: 'bg-blue-50 text-blue-600' },
  { rank: 3, initials: 'ER', name: 'Elena R.',  sub: '1일 전 업데이트',   progress: 40,  color: 'bg-red-100 text-red-500',   tag: '1.5kg 남음',       tagCls: 'bg-red-50 text-red-500' },
  { rank: 4, initials: '나', name: '나 (Kim)',  sub: '방금 업데이트',     progress: 60,  color: 'bg-primary-mid text-primary', tag: '1.0kg 남음',       tagCls: 'bg-blue-50 text-blue-600', isMe: true },
]

const CHAT = [
  { id: 1, initials: 'MV', name: 'Marcus V.', color: 'bg-blue-100 text-blue-600', text: '엘레나, 아까 사무실에서 도넛 먹는 거 다 봤어요! 🍩🚨', time: '오전 11:42', me: false },
  { id: 2, initials: '나', name: '나',          color: 'bg-primary-mid text-primary', text: "들켰네요! '치팅 미닛'이었을 뿐이에요 😅", time: '오전 11:45', me: true },
  { id: 3, initials: 'SJ', name: 'Sarah J.',  color: 'bg-green-100 text-green-700', text: '자제력 있게 먹는 게 진짜 고수!', time: '오전 11:50', me: false },
]

const MEDALS = ['🥇', '🥈', '🥉', '']

export default function MissionDetailPage() {
  const router = useRouter()
  const [weight, setWeight]   = useState('')
  const [showModal, setShowModal] = useState(false)
  const [msg, setMsg]         = useState('')
  const [messages, setMessages] = useState(CHAT)

  const sendMsg = () => {
    if (!msg.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), initials: '나', name: '나', color: 'bg-primary-mid text-primary', text: msg.trim(), time: '방금', me: true }])
    setMsg('')
  }

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} className="text-gray-800" />
        </button>
        <div>
          <p className="font-extrabold text-base">다이어트 챌린지: 2kg 감량</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <p className="text-sm text-gray-500 mb-4">목표 달성에 집중하세요! 모든 건강한 선택이 중요합니다. 팀원들 모두 화이팅! 🥗✨</p>

        {/* Penalty card */}
        <div className="card text-center">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-2xl mx-auto mb-2">🍰</div>
          <p className="text-xs text-gray-400 mb-1">벌칙</p>
          <p className="font-extrabold text-base">패배자는 커피와 케이크 쏘기</p>
          <p className="text-xs text-gray-400 mt-1">당신이 되지 않게 조심하세요!</p>
        </div>

        {/* My progress */}
        <div className="bg-primary rounded-2xl p-5 mb-4">
          <p className="text-xs text-white/75 mb-1">나의 진행 상황</p>
          <p className="text-3xl font-extrabold text-white mb-3">1.2kg 감량함</p>
          <div className="bg-white/25 rounded-full h-2 mb-4 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '60%' }} />
          </div>
          <button onClick={() => setShowModal(true)}
            className="w-full bg-white text-primary rounded-xl py-3 text-sm font-bold">
            나의 몸무게 업데이트
          </button>
        </div>

        {/* Leaderboard */}
        <div className="flex items-center justify-between mb-3">
          <p className="section-title mb-0">실시간 리더보드</p>
          <span className="badge badge-blue">4명 참여중</span>
        </div>
        <div className="card divide-y divide-gray-50">
          {PARTICIPANTS.map(p => (
            <div key={p.rank} className={cn('py-3', p.isMe && 'bg-blue-50/50 -mx-4 px-4 rounded-xl')}>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-lg w-6 shrink-0">{MEDALS[p.rank - 1]}</span>
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0', p.color)}>{p.initials}</div>
                <div className="flex-1">
                  <p className={cn('text-sm font-bold', p.isMe && 'text-primary')}>{p.name}</p>
                  <p className="text-[11px] text-gray-400">{p.sub}</p>
                </div>
                <span className={cn('text-xs font-bold px-2 py-1 rounded-full', p.tagCls)}>{p.tag}</span>
              </div>
              <div className="progress-track ml-8">
                <div className="progress-fill" style={{ width: `${p.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Chat box */}
        <p className="section-title mt-4">수다 박스 💬</p>
        <div className="card">
          <div className="space-y-3 mb-3">
            {messages.map(m => (
              <div key={m.id} className={cn('flex gap-2 items-end', m.me && 'flex-row-reverse')}>
                {!m.me && (
                  <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0', m.color)}>{m.initials}</div>
                )}
                <div className={cn('max-w-[75%]', m.me && 'items-end flex flex-col')}>
                  {!m.me && <p className="text-[11px] font-bold mb-1">{m.name}</p>}
                  <div className={cn(
                    'px-3 py-2 text-sm leading-relaxed',
                    m.me
                      ? 'bg-primary text-white rounded-2xl rounded-br-sm'
                      : 'bg-gray-50 text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100'
                  )}>{m.text}</div>
                  <p className="text-[10px] text-gray-400 mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={msg} onChange={e => setMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
              placeholder="자유롭게 대화해보세요..."
              className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-primary" />
            <button onClick={sendMsg} className="w-9 h-9 bg-primary rounded-full flex items-center justify-center shrink-0">
              <Send size={15} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Weight update modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-t-3xl w-full max-w-[430px] p-6">
            <p className="text-lg font-bold mb-4">몸무게 업데이트</p>
            <div className="flex items-center gap-3 mb-5">
              <input type="number" step="0.1" value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="73.2"
                className="flex-1 border-2 border-primary rounded-xl px-4 py-3 text-2xl text-center font-bold outline-none" />
              <span className="text-lg text-gray-400">kg</span>
            </div>
            <div className="flex gap-3">
              <button className="btn-ghost flex-1 py-3" onClick={() => setShowModal(false)}>취소</button>
              <button className="btn-primary flex-[2] py-3" onClick={() => setShowModal(false)}>저장하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
