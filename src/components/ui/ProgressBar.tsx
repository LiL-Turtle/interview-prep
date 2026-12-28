interface ProgressBarProps {
  learned: number
  total: number
}

function noteFor(pct: number): string {
  if (pct === 0) return 'Bắt đầu nào 🚀'
  if (pct < 34) return 'Cố lên 💪'
  if (pct < 67) return 'Đang ngon 🔥'
  if (pct < 100) return 'Sắp xong rồi ✨'
  return 'Hoàn tất! 🎉'
}

export function ProgressBar({ learned, total }: ProgressBarProps) {
  const pct = total ? Math.round((learned / total) * 100) : 0
  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-label">
        <span>
          {learned} / {total} câu đã thuộc
        </span>
        <span>{noteFor(pct)}</span>
      </div>
    </div>
  )
}
