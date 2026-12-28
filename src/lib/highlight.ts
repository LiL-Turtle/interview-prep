// Syntax highlighting via highlight.js. We load the core engine plus only the
// languages this app uses (keeps the bundle small). Colors come from our own
// CSS tokens (see styles/index.css), not a highlight.js theme.
import hljs from 'highlight.js/lib/core'
import type { LanguageFn } from 'highlight.js'
import java from 'highlight.js/lib/languages/java'
import sql from 'highlight.js/lib/languages/sql'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import bash from 'highlight.js/lib/languages/bash'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import yaml from 'highlight.js/lib/languages/yaml'
import { LANG_NAME } from '@/data/questions'

const LANGUAGES: Array<[string, LanguageFn]> = [
  ['java', java],
  ['sql', sql],
  ['javascript', javascript],
  ['typescript', typescript],
  ['xml', xml],
  ['bash', bash],
  ['dockerfile', dockerfile],
  ['yaml', yaml],
]
for (const [name, fn] of LANGUAGES) hljs.registerLanguage(name, fn)

export interface Highlighted {
  html: string
  lang: string
  label: string
}

export function highlight(code: string, subset: string[]): Highlighted {
  const fallbackLang = subset[0] ?? 'plaintext'
  try {
    const res =
      subset.length === 1
        ? hljs.highlight(code, { language: subset[0] })
        : hljs.highlightAuto(code, subset)
    const lang = res.language || fallbackLang
    return { html: res.value, lang, label: LANG_NAME[lang] ?? 'Code' }
  } catch {
    return { html: escapeHtml(code), lang: fallbackLang, label: LANG_NAME[fallbackLang] ?? 'Code' }
  }
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
