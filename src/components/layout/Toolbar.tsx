import type { Category, Difficulty } from '@/data/questions'
import { Chip } from '@/components/ui'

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
            placeholder="Tìm câu hỏi… (vd: JWT, N+1, useEffect, rebase)"
            autoComplete="off"
          />
        </label>
        <select aria-label="Lọc theo độ khó" value={diff} onChange={(e) => onDiff(e.target.value as DiffFilter)}>
          <option value="all">Mọi độ khó</option>
          <option value="basic">Cơ bản</option>
          <option value="mid">Trung bình</option>
          <option value="adv">Nâng cao</option>
        </select>
        <label className="toggle-only">
          <input type="checkbox" checked={onlyUnlearned} onChange={(e) => onOnlyUnlearned(e.target.checked)} />
          Chưa thuộc
        </label>
        <button className="btn" type="button" title="Xóa toàn bộ tiến độ đã tick" onClick={onReset}>
          Reset
        </button>
      </div>
      <div className="chips">
        <Chip label="Tất cả" count={total} active={activeCat === 'all'} onClick={() => select('all')} />
        {cats.map((c) => (
          <Chip
            key={c.id}
            label={c.title}
            count={counts[c.id] ?? 0}
            active={activeCat === c.id}
            onClick={() => select(c.id)}
          />
        ))}
      </div>
    </div>
  )
}
