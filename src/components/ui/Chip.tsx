interface ChipProps {
  label: string
  count: number
  active: boolean
  onClick: () => void
}

export function Chip({ label, count, active, onClick }: ChipProps) {
  return (
    <button type="button" className={`chip${active ? ' active' : ''}`} onClick={onClick}>
      {label}
      <span className="c">{count}</span>
    </button>
  )
}
