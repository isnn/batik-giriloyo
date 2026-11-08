// Contact data is FAKE placeholder data (spec D9). Replace before launch.
export interface Phone {
  display: string
  waUrl: string
  tel: string
  dummy: boolean
}

export interface SiteConfig {
  phones: Phone[]
  whatsappBase: string
  address: string
  hours: { id: string; en: string }
  mapUrl: string
  dummy: boolean
}

const address = 'Jl. Imogiri Timur km 14, Wukirsari, Imogiri, Bantul, Yogyakarta'

export const config: SiteConfig = {
  phones: [
    { display: '0812 0000 0001', waUrl: 'https://wa.me/6281200000001', tel: '+6281200000001', dummy: true },
    { display: '0812 0000 0002', waUrl: 'https://wa.me/6281200000002', tel: '+6281200000002', dummy: true },
  ],
  whatsappBase: 'https://wa.me/',
  address,
  hours: { id: 'Buka setiap hari 08.00–16.00 WIB', en: 'Every day 08.00–16.00 WIB' },
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  dummy: true,
}
