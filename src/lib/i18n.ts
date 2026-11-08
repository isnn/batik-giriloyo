import { createContext, useContext } from 'react'
import { getContent, type Content, type Lang } from '../content'

export const LangContext = createContext<Lang>('id')

export function useLang(): Lang {
  return useContext(LangContext)
}

export function useContent(): Content {
  return getContent(useLang())
}
