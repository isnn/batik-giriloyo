import type { ReactNode } from 'react'
import type { Lang } from '../content'
import { LangContext } from '../lib/i18n'

export default function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}
