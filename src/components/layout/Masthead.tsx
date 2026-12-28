import { ProgressBar, ThemeToggle } from '@/components/ui'

interface MastheadProps {
  total: number
  learned: number
  catCount: number
  onThemeToggle: () => void
}

export function Masthead({ total, learned, catCount, onThemeToggle }: MastheadProps) {
  const pct = total ? Math.round((learned / total) * 100) : 0
  return (
    <header className="masthead">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <p className="eyebrow">Ôn phỏng vấn · 1+ năm kinh nghiệm</p>
          <h1>Bộ câu hỏi phỏng vấn Full-stack</h1>
        </div>
        <ThemeToggle onToggle={onThemeToggle} />
      </div>
      <p className="lede">
        Bám sát CV của bạn — <b>Java 21 / Spring Boot / Spring Security (JWT) / JPA / MyBatis / SQL</b> ở backend và{' '}
        <b>React / TypeScript / Next.js / TanStack Query / Zustand</b> ở frontend, cùng Git, Docker, kiến trúc
        multi-tenant và câu hỏi hành vi. Bấm từng thẻ để lật đáp án gợi ý, tick <b>Thuộc</b> khi đã nắm. Tiến độ lưu
        trong trình duyệt của bạn.
      </p>

      <div className="stat-row">
        <div className="stat">
          <div className="n">{total}</div>
          <div className="l">Tổng câu</div>
        </div>
        <div className="stat accent">
          <div className="n">{learned}</div>
          <div className="l">Đã thuộc</div>
        </div>
        <div className="stat">
          <div className="n">{pct}%</div>
          <div className="l">Hoàn thành</div>
        </div>
        <div className="stat">
          <div className="n">{catCount}</div>
          <div className="l">Chủ đề</div>
        </div>
      </div>

      <ProgressBar learned={learned} total={total} />
    </header>
  )
}
