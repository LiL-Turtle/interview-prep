import { ProgressBar, ThemeToggle, LangToggle } from '@/components/ui'
import { useI18n } from '@/i18n'

interface MastheadProps {
  total: number
  learned: number
  catCount: number
  onThemeToggle: (origin?: { x: number; y: number }) => void
  onLangToggle: () => void
}

export function Masthead({ total, learned, catCount, onThemeToggle, onLangToggle }: MastheadProps) {
  const { t } = useI18n()
  const pct = total ? Math.round((learned / total) * 100) : 0
  return (
    <header className="masthead">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: 8, flex: 'none' }}>
          <LangToggle onToggle={onLangToggle} />
          <ThemeToggle onToggle={onThemeToggle} title={t.themeTitle} />
        </div>
      </div>
      <p className="lede" dangerouslySetInnerHTML={{ __html: t.ledeHtml }} />

      <div className="stat-row">
        <div className="stat">
          <div className="n">{total}</div>
          <div className="l">{t.statTotal}</div>
        </div>
        <div className="stat accent">
          <div className="n">{learned}</div>
          <div className="l">{t.statLearned}</div>
        </div>
        <div className="stat">
          <div className="n">{pct}%</div>
          <div className="l">{t.statDone}</div>
        </div>
        <div className="stat">
          <div className="n">{catCount}</div>
          <div className="l">{t.statTopics}</div>
        </div>
      </div>

      <ProgressBar learned={learned} total={total} />
    </header>
  )
}
