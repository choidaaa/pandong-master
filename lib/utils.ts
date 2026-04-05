import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function openKakaoGift() {
  const deep = 'kakaotalk://store/gift'
  const web  = 'https://gift.kakao.com'
  window.location.href = deep
  setTimeout(() => window.open(web, '_blank', 'noopener'), 1500)
}

export function openKakaoPay(amount?: number) {
  const url = amount
    ? `https://qr.kakaopay.com/tos?amount=${amount}`
    : 'https://qr.kakaopay.com/tos'
  window.open(url, '_blank', 'noopener')
}
