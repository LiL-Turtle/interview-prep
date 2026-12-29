import type { Difficulty } from '@/data/questions'
import { useI18n } from '@/i18n'

const CLASS: Record<Difficulty, string> = { basic: 'd-basic', mid: 'd-mid', adv: 'd-adv' }

export function DifficultyBadge({ d }: { d: Difficulty }) {
  const { t } = useI18n()
  const label: Record<Difficulty, string> = { basic: t.diffBasic, mid: t.diffMid, adv: t.diffAdv }
  return <span className={`badge ${CLASS[d]}`}>{label[d]}</span>
}
