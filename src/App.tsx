import { useMemo, useState } from 'react'
import { CATS, DATA, LANG_SUBSET } from '@/data/questions'
import { DATA_EN } from '@/data/questions.en'
import { stripHtml } from '@/lib'
import { useLearned, useTheme, useLang } from '@/hooks'
import { CategorySection, Masthead, Toolbar } from '@/components'
import type { DiffFilter } from '@/components'
import { LangContext, STRINGS, CAT_TITLE_EN } from '@/i18n'

// Precomputed, lowercased plain text of each question (Vietnamese + English),
// so search matches regardless of the active display language.
const SEARCH: Record<string, string[]> = Object.fromEntries(
  CATS.map((c) => {
    const vi = DATA[c.id] ?? []
    const en = DATA_EN[c.id] ?? []
    return [c.id, vi.map((qa, i) => `${stripHtml(qa.q)} ${stripHtml(en[i]?.q ?? '')}`.toLowerCase())]
  }),
)

const COUNTS: Record<string, number> = Object.fromEntries(CATS.map((c) => [c.id, DATA[c.id]?.length ?? 0]))
const TOTAL = CATS.reduce((n, c) => n + (DATA[c.id]?.length ?? 0), 0)

export default function App() {
  const { learned, toggle, reset } = useLearned()
  const { toggle: toggleTheme } = useTheme()
  const { lang, toggle: toggleLang } = useLang()
  const t = STRINGS[lang]

  const [query, setQuery] = useState('')
  const [diff, setDiff] = useState<DiffFilter>('all')
  const [onlyUnlearned, setOnlyUnlearned] = useState(false)
  const [activeCat, setActiveCat] = useState('all')

  const q = query.trim().toLowerCase()

  const sections = useMemo(() => {
    return CATS.map((cat) => {
      const vi = DATA[cat.id] ?? []
      const en = DATA_EN[cat.id] ?? []
      const items = vi
        .map((qa, i) => ({
          d: qa.d,
          q: lang === 'en' ? en[i]?.q ?? qa.q : qa.q,
          a: lang === 'en' ? en[i]?.a ?? qa.a : qa.a,
          index: i + 1,
          id: `${cat.id}-${i}`,
        }))
        .filter((it) => {
          if (activeCat !== 'all' && activeCat !== cat.id) return false
          if (diff !== 'all' && it.d !== diff) return false
          if (onlyUnlearned && learned.has(it.id)) return false
          if (q && !SEARCH[cat.id][it.index - 1].includes(q)) return false
          return true
        })
      const learnedCount = vi.reduce((n, _qa, i) => (learned.has(`${cat.id}-${i}`) ? n + 1 : n), 0)
      return { cat, items, learnedCount, totalInCat: vi.length }
    }).filter((s) => s.items.length > 0)
  }, [q, diff, onlyUnlearned, activeCat, learned, lang])

  return (
    <LangContext.Provider value={{ lang, t }}>
      <div className="wrap">
        <Masthead
          total={TOTAL}
          learned={learned.size}
          catCount={CATS.length}
          onThemeToggle={toggleTheme}
          onLangToggle={toggleLang}
        />

        <Toolbar
          query={query}
          onQuery={setQuery}
          diff={diff}
          onDiff={setDiff}
          onlyUnlearned={onlyUnlearned}
          onOnlyUnlearned={setOnlyUnlearned}
          onReset={reset}
          cats={CATS}
          counts={COUNTS}
          total={TOTAL}
          activeCat={activeCat}
          onActiveCat={setActiveCat}
        />

        <main>
          {sections.map(({ cat, items, learnedCount, totalInCat }) => (
            <CategorySection
              key={cat.id}
              cat={cat}
              title={lang === 'en' ? CAT_TITLE_EN[cat.id] ?? cat.title : cat.title}
              items={items}
              subset={LANG_SUBSET[cat.id] ?? ['java']}
              learnedCount={learnedCount}
              totalInCat={totalInCat}
              isLearned={(id) => learned.has(id)}
              onToggleLearned={toggle}
            />
          ))}
        </main>

        {sections.length === 0 && (
          <div className="empty">
            <div className="big">{t.emptyBig}</div>
            <div>{t.emptySub}</div>
          </div>
        )}

        <footer>
          <div dangerouslySetInnerHTML={{ __html: t.footer1Html }} />
          <div style={{ marginTop: 6 }} dangerouslySetInnerHTML={{ __html: t.footer2Html }} />
        </footer>
      </div>
    </LangContext.Provider>
  )
}
