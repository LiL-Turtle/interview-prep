import { useI18n } from '@/i18n'

export function LangToggle({ onToggle }: { onToggle: () => void }) {
  const { lang, t } = useI18n()
  return (
    <button
      className="lang-btn"
      type="button"
      onClick={onToggle}
      title={t.langTitle}
      aria-label={t.langTitle}
    >
      <span className={lang === 'vi' ? 'on' : ''}>VI</span>
      <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </button>
  )
}
