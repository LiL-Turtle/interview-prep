import { useMemo } from 'react'
import { parseAnswer } from '@/lib'
import { CodeBlock } from '@/components/ui'

interface AnswerProps {
  html: string
  subset: string[]
}

export function Answer({ html, subset }: AnswerProps) {
  const parts = useMemo(() => parseAnswer(html), [html])
  return (
    <div className="answer-inner">
      {parts.map((part, i) =>
        part.type === 'code' ? (
          <CodeBlock key={i} code={part.code} subset={subset} />
        ) : (
          <div key={i} dangerouslySetInnerHTML={{ __html: part.html }} />
        ),
      )}
    </div>
  )
}
