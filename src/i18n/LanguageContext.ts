import { createContext, useContext } from 'react'
import { DEFAULT_LANGUAGE, type Language } from './languages'

export const LanguageContext = createContext<Language>(DEFAULT_LANGUAGE)

export function useLanguage(): Language {
  return useContext(LanguageContext)
}
