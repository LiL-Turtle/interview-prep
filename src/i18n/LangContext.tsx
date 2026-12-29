import { createContext, useContext } from 'react'
import { STRINGS, type Lang, type UIStrings } from './strings'

interface LangValue {
  lang: Lang
  t: UIStrings
}

export const LangContext = createContext<LangValue>({ lang: 'vi', t: STRINGS.vi })

export const useI18n = () => useContext(LangContext)
