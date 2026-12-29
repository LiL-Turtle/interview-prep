import { useMemo, useState } from 'react'
import { highlight } from '@/lib'
import { useI18n } from '@/i18n'

const COPY_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
)

interface CodeBlockProps {
  code: string
  /** highlight.js language candidates for this category */
  subset: string[]
}

export function CodeBlock({ code, subset }: CodeBlockProps) {
  const { t } = useI18n()
  const { html, label } = useMemo(() => highlight(code, subset), [code, subset])
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(code)
      else fallbackCopy(code)
    } catch {
      fallbackCopy(code)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="code-card">
      <div className="code-head">
        <span className="code-lang">{label}</span>
        <button type="button" className={`code-copy${copied ? ' copied' : ''}`} onClick={copy}>
          {COPY_ICON}
          <span>{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      <pre>
        <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  )
}

function fallbackCopy(text: string) {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.top = '-9999px'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    document.execCommand('copy')
    ta.remove()
  } catch {
    /* ignore */
  }
}
