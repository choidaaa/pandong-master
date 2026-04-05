'use client'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Search, Settings, Plus, Smile, ImageIcon, Send } from 'lucide-react'
import { cn, formatTime } from '@/lib/utils'

const INIT_MESSAGES = [
  { id: 1, user: '민지', initials: '민', color: 'bg-purple-100 text-purple-600', text: '이번엔 진짜 샐러드만 먹었다! 🥗 다들 오늘 식단 어떻게 하셨나요?', time: '오전 11:42', me: false, read: false },
  { id: 2, user: '준호', initials: '준', color: 'bg-green-100 text-green-700', text: '인증샷 고고! 저도 샐러드 완료입니다.', time: '오전 11:45', me: false, isProof: true, read: false },
  { id: 3, user: '나',   initials: '나', color: 'bg-primary-mid text-primary', text: '와 다들 대단하시네요! 저는 방금 닭가슴살 셰이크 마셨어요 🥤', time: '오전 11:50', me: true, read: true },
  { id: 4, user: '서연', initials: '서', color: 'bg-yellow-100 text-yellow-700', text: '셰이크는 반칙 아닌가요 ㅋㅋㅋ', time: '오전 11:52', me: false, popular: true, read: false },
]

export default function ChatRoomPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [messages, setMessages] = useState(INIT_MESSAGES)
  const [input, setInput]       = useState('')
  const bottomRef               = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, {
      id: Date.now(), user: '나', initials: '나',
      color: 'bg-primary-mid text-primary',
      text: input.trim(), time: '방금', me: true, read: false,
    }])
    setInput('')
  }

  return (
    <div className="flex flex-col h-dvh">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shrink-0">
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} className="text-gray-800" />
        </button>
        <div className="flex-1">
          <p className="font-bold text-[15px]">다이어트 챌린지</p>
          <p className="text-[11px] text-green-600 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
            8명의 멤버 활동 중
          </p>
        </div>
        <Search size={20} className="text-gray-400" />
        <Settings size={20} className="text-gray-400" />
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 bg-surface space-y-4">
        <div className="text-center">
          <span className="bg-gray-200 text-gray-500 text-xs px-3 py-1 rounded-full">오늘, 10월 24일</span>
        </div>

        {messages.map(m => (
          <div key={m.id} className={cn('flex gap-2 items-end', m.me && 'flex-row-reverse')}>
            {!m.me && (
              <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0', m.color)}>
                {m.initials}
              </div>
            )}
            <div className={cn('max-w-[75%]', m.me && 'items-end flex flex-col')}>
              {!m.me && <p className="text-xs font-bold text-gray-800 mb-1">{m.user}</p>}

              {m.isProof && (
                <div className="w-48 h-32 rounded-xl bg-gray-200 flex items-center justify-center mb-1.5 overflow-hidden">
                  <div className="text-center text-gray-400">
                    <ImageIcon size={28} className="mx-auto mb-1" />
                    <p className="text-xs">인증샷</p>
                  </div>
                </div>
              )}

              <div className={cn('flex items-end gap-2', m.me && 'flex-row-reverse')}>
                <div className={cn(
                  'px-3.5 py-2.5 text-sm leading-relaxed',
                  m.me
                    ? 'bg-primary text-white rounded-2xl rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100'
                )}>
                  {m.text}
                </div>
                {m.popular && (
                  <button className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                    ♥ 인기
                  </button>
                )}
              </div>

              <p className={cn('text-[10px] text-gray-400 mt-1', m.me && 'text-right')}>
                {m.me && m.read && <span className="text-primary mr-1">읽음</span>}
                {m.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-2 shrink-0"
           style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
          <Plus size={16} className="text-gray-400" />
        </button>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
          <Smile size={16} className="text-gray-400" />
        </button>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="메시지를 입력하세요..."
          className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-primary" />
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
          <ImageIcon size={16} className="text-gray-400" />
        </button>
        <button onClick={send}
          className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
          <Send size={16} className="text-white" />
        </button>
      </div>
    </div>
  )
}
