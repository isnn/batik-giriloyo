import { getConfig } from '../content'

/** WhatsApp chat link to the main contact with a prefilled message. */
export function waLink(message: string): string {
  return `${getConfig().phones[0].waUrl}?text=${encodeURIComponent(message)}`
}
