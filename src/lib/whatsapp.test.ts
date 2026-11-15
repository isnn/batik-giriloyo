import { describe, expect, it } from 'vitest'
import { waLink } from './whatsapp'

describe('waLink', () => {
  it('opens the WhatsApp app through wa.me on phones', () => {
    expect(waLink('Halo & salam', true)).toBe('https://wa.me/6281200000001?text=Halo%20%26%20salam')
  })

  it('goes straight to WhatsApp Web on desktops', () => {
    expect(waLink('Halo & salam', false)).toBe(
      'https://web.whatsapp.com/send?phone=6281200000001&text=Halo%20%26%20salam',
    )
  })
})
