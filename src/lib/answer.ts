// An answer is an HTML string that may embed one or more <pre><code>…</code></pre>
// blocks. We split it into ordered parts so React can render prose as HTML and
// code through the <CodeBlock> component (header + copy + syntax highlight).

export type AnswerPart =
  | { type: 'html'; html: string }
  | { type: 'code'; code: string }

const CODE_RE = /<pre><code>([\s\S]*?)<\/code><\/pre>/g

export function parseAnswer(answer: string): AnswerPart[] {
  const parts: AnswerPart[] = []
  let last = 0
  let m: RegExpExecArray | null
  CODE_RE.lastIndex = 0
  while ((m = CODE_RE.exec(answer)) !== null) {
    if (m.index > last) parts.push({ type: 'html', html: answer.slice(last, m.index) })
    parts.push({ type: 'code', code: decodeEntities(m[1]) })
    last = m.index + m[0].length
  }
  if (last < answer.length) parts.push({ type: 'html', html: answer.slice(last) })
  return parts
}

/** Decode the handful of entities we encode inside code samples. `&amp;` last. */
export function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
}

/** Plain text of an HTML snippet, for search matching. */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, '')
}
