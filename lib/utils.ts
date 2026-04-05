import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long', day: 'numeric',
  }).format(new Date(dateStr))
}

export function formatTime(dateStr: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date(dateStr))
}

export function getInitials(name: string) {
  return name.slice(0, 2).toUpperCase()
}

export function openKakaoPay(amount?: number) {
  const url = amount
    ? `https://qr.kakaopay.com/tos?amount=${amount}`
    : 'https://qr.kakaopay.com/tos'
  window.open(url, '_blank', 'noopener,noreferrer')
}

export function openKakaoGift() {
  const kakaoDeep = 'kakaotalk://store/gift'
  const webFallback = 'https://gift.kakao.com'
  window.location.href = kakaoDeep
  setTimeout(() => { window.open(webFallback, '_blank', 'noopener,noreferrer') }, 1500)
}
