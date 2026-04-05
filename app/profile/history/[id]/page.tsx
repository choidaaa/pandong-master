'use client'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Star } from 'lucide-react'
import { openKakaoGift, openKakaoPay } from '@/lib/utils'

export default function ResultPage({ params }: { params: { id: string } }) {
  const router = useRouter()

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} className="text-gray-800" />
        </button>
        <p className="font-bold text-base">미션 결과</p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {/* Title */}
        <div className="text-center mb-6">
          <p className="text-3xl font-extrabold">미션 성공! 🏆</p>
          <p className="text-sm text-gray-400 mt-2">이번 주 저축 챌린지가 마무리되었습니다.</p>
        </div>

        {/* Winner card */}
        <div className="card p-5 mb-3">
          <div className="text-center mb-4">
            <span className="badge badge-green">승자</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-green-100 border-2 border-green-500 flex items-center justify-center text-2xl font-extrabold text-green-700 shrink-0">
              JL
            </div>
            <div>
              <p className="text-xl font-extrabold">Ji-eun Lee</p>
              <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                <Star size={13} className="text-primary fill-primary" />
                미션 100% 달성
              </p>
            </div>
          </div>
        </div>

        {/* Badge banner */}
        <div className="bg-primary rounded-3xl p-6 text-center mb-4">
          <div className="text-5xl mb-3">🏆</div>
          <p className="text-lg font-extrabold text-white">새로운 배지</p>
          <p className="text-sm text-white/80 mt-1">꾸준한 저축왕</p>
        </div>

        {/* Penalty section */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-base font-bold">결과 발표</p>
          <span className="text-sm text-red-500 font-semibold">벌칙 총액: 15,000원</span>
        </div>

        <div className="card flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 shrink-0">
            MK
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm">Min-su Kim</p>
            <p className="text-xs text-gray-400">'데일리 커피 로그' 미인증</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-red-500 font-bold">지불할 벌칙</p>
            <p className="text-sm font-bold">프리미엄 커피 1잔</p>
          </div>
        </div>

        {/* Gift buttons — 법적 준수: 외부 딥링크만 사용 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-3">
          <p className="text-xs text-yellow-700 font-semibold mb-1">💡 안내</p>
          <p className="text-xs text-yellow-600">판돈마스터는 앱 내 결제를 지원하지 않습니다. 외부 서비스를 통해 직접 선물해 주세요.</p>
        </div>

        <button onClick={openKakaoGift}
          className="btn-primary mb-3">
          <span className="text-lg">☕</span>
          커피 기프티콘 보내기
        </button>

        <button onClick={() => openKakaoPay(15000)}
          className="btn-secondary mb-3">
          <span className="text-lg">💛</span>
          카카오페이로 송금하기
        </button>

        <button className="btn-ghost">
          <span className="text-lg">↗</span>
          단체 채팅방에 공유하기
        </button>
      </div>
    </div>
  )
}
