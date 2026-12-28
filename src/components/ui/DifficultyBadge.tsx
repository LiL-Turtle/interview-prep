import type { Difficulty } from '@/data/questions'

const LABEL: Record<Difficulty, string> = { basic: 'Cơ bản', mid: 'Trung bình', adv: 'Nâng cao' }
const CLASS: Record<Difficulty, string> = { basic: 'd-basic', mid: 'd-mid', adv: 'd-adv' }

export function DifficultyBadge({ d }: { d: Difficulty }) {
  return <span className={`badge ${CLASS[d]}`}>{LABEL[d]}</span>
}
