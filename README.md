# 판돈마스터

소셜 챌린지 앱 — 친구들과 미션을 완수하고 벌칙을 피하세요!

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (Pretendard font)
- **Animation**: Framer Motion (5-step form)
- **Backend**: Supabase (Auth + DB + Realtime)
- **Icons**: Lucide React
- **Deploy**: Vercel (Seoul region)

## 화면 구성

| 화면 | 경로 | 설명 |
|------|------|------|
| 홈 | `/` | 미션 대시보드, 피드 |
| 새 미션 | `/create` | 5단계 미션 생성 폼 |
| 미션 상세 | `/mission/[id]` | 리더보드 + 수다박스 |
| 채팅 목록 | `/chat` | 미션/개인 채팅 탭 |
| 채팅방 | `/chat/[id]` | Realtime 채팅 + 인증샷 |
| 프로필 | `/profile` | 통계 + 하위메뉴 |
| 미션 내역 | `/profile/history` | 필터별 기록 |
| 미션 결과 | `/profile/history/[id]` | 결과 + 기프티콘 버튼 |

## 배포 방법

### 1. Supabase 설정

1. [supabase.com](https://supabase.com) → 새 프로젝트 생성
2. SQL Editor → `supabase-schema.sql` 전체 실행
3. Project Settings → API → URL과 anon key 복사

### 2. 환경변수 설정

```bash
cp .env.example .env.local
# .env.local 파일에 Supabase 정보 입력
```

### 3. 로컬 실행

```bash
npm install
npm run dev
# http://localhost:3000
```

### 4. Vercel 배포

```bash
# Vercel CLI 설치 (최초 1회)
npm i -g vercel

# 배포
vercel --prod

# 환경변수 등록 (Vercel 대시보드 또는 CLI)
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

## 법적 준수 사항

- 앱 내 결제/머니 시스템 **없음**
- '커피 기프티콘 보내기' → `kakaotalk://store/gift` 딥링크
- '카카오페이 송금' → `https://qr.kakaopay.com/tos` 외부 URL
- 모든 금전 거래는 **외부 앱에서만** 처리

## 폴더 구조

```
app/
  page.tsx                    # 홈 (미션 대시보드)
  create/page.tsx             # 새 미션 만들기
  mission/[id]/page.tsx       # 미션 상세
  chat/page.tsx               # 채팅 목록
  chat/[id]/page.tsx          # 채팅방
  profile/page.tsx            # My Profile
  profile/history/page.tsx    # 미션 내역
  profile/history/[id]/page.tsx # 미션 결과

components/
  layout/BottomNav.tsx        # 하단 4탭 고정 네비게이션

lib/
  supabase.ts                 # Supabase 클라이언트
  useLeaderboard.ts           # 실시간 리더보드 훅
  useChat.ts                  # Supabase Realtime 채팅 훅
  utils.ts                    # 유틸 + 카카오 딥링크
```
