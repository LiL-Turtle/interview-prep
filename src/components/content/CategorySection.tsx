import type { Category, QA } from '@/data/questions'
import { QuestionCard } from './QuestionCard'

export interface VisibleItem {
  qa: QA
  /** 1-based number within the category (original order) */
  index: number
}

interface CategorySectionProps {
  cat: Category
  items: VisibleItem[]
  subset: string[]
  learnedCount: number
  totalInCat: number
  isLearned: (id: string) => boolean
  onToggleLearned: (id: string) => void
}

export function CategorySection({
  cat,
  items,
  subset,
  learnedCount,
  totalInCat,
  isLearned,
  onToggleLearned,
}: CategorySectionProps) {
  return (
    <section className="cat" id={`cat-${cat.id}`}>
      <div className="cat-head">
        <span className="cat-code">{cat.code}</span>
        <h2 className="cat-title">{cat.title}</h2>
        <span className="cat-prog">
          {learnedCount}/{totalInCat} thuộc
        </span>
      </div>
      <div className="cards">
        {items.map(({ qa, index }) => {
          const id = `${cat.id}-${index - 1}`
          return (
            <QuestionCard
              key={id}
              qa={qa}
              code={cat.code}
              index={index}
              subset={subset}
              learned={isLearned(id)}
              onToggleLearned={() => onToggleLearned(id)}
            />
          )
        })}
      </div>
    </section>
  )
}
