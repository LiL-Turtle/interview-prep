import { useMemo, useState } from 'react'
import { CATS, DATA, LANG_SUBSET } from '@/data/questions'
import { stripHtml } from '@/lib'
import { useLearned, useTheme } from '@/hooks'
import { CategorySection, Masthead, Toolbar } from '@/components'
import type { DiffFilter } from '@/components'

// Precomputed, lowercased plain text of each question, for fast search.
const SEARCH: Record<string, string[]> = Object.fromEntries(
  CATS.map((c) => [c.id, (DATA[c.id] ?? []).map((qa) => stripHtml(qa.q).toLowerCase())]),
)

const COUNTS: Record<string, number> = Object.fromEntries(CATS.map((c) => [c.id, DATA[c.id]?.length ?? 0]))
const TOTAL = CATS.reduce((n, c) => n + (DATA[c.id]?.length ?? 0), 0)

export default function App() {
  const { learned, toggle, reset } = useLearned()
  const { toggle: toggleTheme } = useTheme()

  const [query, setQuery] = useState('')
  const [diff, setDiff] = useState<DiffFilter>('all')
  const [onlyUnlearned, setOnlyUnlearned] = useState(false)
  const [activeCat, setActiveCat] = useState('all')

  const q = query.trim().toLowerCase()

  const sections = useMemo(() => {
    return CATS.map((cat) => {
      const all = DATA[cat.id] ?? []
      const items = all
        .map((qa, i) => ({ qa, index: i + 1, id: `${cat.id}-${i}` }))
        .filter(({ qa, index, id }) => {
          if (activeCat !== 'all' && activeCat !== cat.id) return false
          if (diff !== 'all' && qa.d !== diff) return false
          if (onlyUnlearned && learned.has(id)) return false
          if (q && !SEARCH[cat.id][index - 1].includes(q)) return false
          return true
        })
      const learnedCount = all.reduce((n, _qa, i) => (learned.has(`${cat.id}-${i}`) ? n + 1 : n), 0)
      return { cat, items, learnedCount, totalInCat: all.length }
    }).filter((s) => s.items.length > 0)
  }, [q, diff, onlyUnlearned, activeCat, learned])

  return (
    <div className="wrap">
      <Masthead total={TOTAL} learned={learned.size} catCount={CATS.length} onThemeToggle={toggleTheme} />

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
          <div className="big">Không có câu hỏi khớp</div>
          <div>Thử xóa bớt bộ lọc hoặc từ khóa tìm kiếm.</div>
        </div>
      )}

      <footer>
        <div>
          Bộ câu hỏi soạn theo CV của Nguyen Ngoc Bao Thien · mức junior → mid (1+ năm). Đáp án là{' '}
          <b>gợi ý định hướng</b> để bạn tự diễn đạt lại bằng ngôn ngữ của mình, không phải kịch bản học thuộc.
        </div>
        <div style={{ marginTop: 6 }}>
          Mẹo ôn: hiểu cơ chế + gắn với ví dụ thật từ dự án CARIS / HRM-x của bạn — người phỏng vấn thích câu trả lời
          có trải nghiệm thực tế.
        </div>
      </footer>
    </div>
  )
}
