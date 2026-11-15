import { getConfig } from '../content'

/** Phones and tablets: touch is the main pointer, or the browser reports a mobile OS. */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false
  return coarse || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
}

/**
 * WhatsApp chat link to the main contact with a prefilled message.
 * Phones get wa.me, which opens the WhatsApp app. Desktops go straight to the chat
 * in WhatsApp Web, skipping the "Continue to chat" page that wa.me shows there.
 */
export function waLink(message: string, mobile = isMobileDevice()): string {
  const phone = getConfig().phones[0]
  const text = encodeURIComponent(message)
  if (mobile) return `${phone.waUrl}?text=${text}`
  return `https://web.whatsapp.com/send?phone=${phone.tel.replace(/\D/g, '')}&text=${text}`
}
