import type { Category, Difficulty } from '@/data/questions'
import { Chip } from '@/components/ui'
import { useI18n, CAT_TITLE_EN } from '@/i18n'

export type DiffFilter = 'all' | Difficulty

interface ToolbarProps {
  query: string
  onQuery: (v: string) => void
  diff: DiffFilter
  onDiff: (v: DiffFilter) => void
  onlyUnlearned: boolean
  onOnlyUnlearned: (v: boolean) => void
  onReset: () => void
  cats: Category[]
  /** total question count per category id */
  counts: Record<string, number>
  total: number
  /** 'all' or a category id */
  activeCat: string
  onActiveCat: (id: string) => void
}

export function Toolbar({
  query,
  onQuery,
  diff,
  onDiff,
  onlyUnlearned,
  onOnlyUnlearned,
  onReset,
  cats,
  counts,
  total,
  activeCat,
  onActiveCat,
}: ToolbarProps) {
  const { lang, t } = useI18n()
  const catLabel = (c: Category) => (lang === 'en' ? CAT_TITLE_EN[c.id] ?? c.title : c.title)
  const select = (id: string) => {
    onActiveCat(id)
    if (id !== 'all') {
      document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="toolbar">
      <div className="search-row">
        <label className="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
          />
        </label>
        <select aria-label={t.diffFilterAria} value={diff} onChange={(e) => onDiff(e.target.value as DiffFilter)}>
          <option value="all">{t.diffAll}</option>
          <option value="basic">{t.diffBasic}</option>
          <option value="mid">{t.diffMid}</option>
          <option value="adv">{t.diffAdv}</option>
        </select>
        <label className="toggle-only">
          <input type="checkbox" checked={onlyUnlearned} onChange={(e) => onOnlyUnlearned(e.target.checked)} />
          {t.onlyUnlearned}
        </label>
        <button className="btn" type="button" title={t.resetTitle} onClick={onReset}>
          {t.reset}
        </button>
      </div>
      <div className="chips">
        <Chip label={t.chipAll} count={total} active={activeCat === 'all'} onClick={() => select('all')} />
        {cats.map((c) => (
          <Chip
            key={c.id}
            label={catLabel(c)}
            count={counts[c.id] ?? 0}
            active={activeCat === c.id}
            onClick={() => select(c.id)}
          />
        ))}
      </div>
    </div>
  )
}
