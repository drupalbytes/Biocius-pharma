import { useEffect } from 'react'
import { BookOpen, CheckCircle2, X } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBorder: 'border-t-[#D91656]',
    headerBg: 'bg-[#FFF5F7]',
    badge: 'border-rose-200 bg-white text-[#C8104B]',
    takeawayBg: 'bg-[#FFF5F7] border-rose-100',
    checkIcon: 'text-[#C8104B]',
  },
  sky: {
    topBorder: 'border-t-[#0284C7]',
    headerBg: 'bg-[#F0F7FF]',
    badge: 'border-sky-200 bg-white text-[#0369A1]',
    takeawayBg: 'bg-[#F0F7FF] border-sky-100',
    checkIcon: 'text-[#0369A1]',
  },
  amber: {
    topBorder: 'border-t-[#F59E0B]',
    headerBg: 'bg-[#FFFBEB]',
    badge: 'border-amber-200 bg-white text-[#B45309]',
    takeawayBg: 'bg-[#FFFBEB] border-amber-100',
    checkIcon: 'text-[#B45309]',
  },
  teal: {
    topBorder: 'border-t-[#008C7E]',
    headerBg: 'bg-[#F0FDF9]',
    badge: 'border-teal-200 bg-white text-[#007A6E]',
    takeawayBg: 'bg-[#F0FDF9] border-teal-100',
    checkIcon: 'text-[#007A6E]',
  },
}

export default function ArticleReaderModal({ article, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  if (!article) return null

  const t = THEME_STYLES[article.theme] || THEME_STYLES.rose

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061E3D]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-t-4 bg-white shadow-2xl ${t.topBorder}`}
      >
        {/* Header */}
        <div className={`flex items-start justify-between gap-4 px-6 py-6 sm:px-8 ${t.headerBg}`}>
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded-full border px-3 py-0.5 font-bold ${t.badge}`}>
                {article.category}
              </span>
              <span className="font-medium text-slate-500">
                {article.date}
                {article.readTime ? ` • ${article.readTime}` : ''}
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-snug text-[#08203E] sm:text-3xl">
              {article.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-xs transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 sm:px-8">
          {/* Key Takeaways */}
          {article.keyTakeaways?.length > 0 && (
            <div className={`rounded-2xl border p-5 ${t.takeawayBg}`}>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#08203E]">
                <BookOpen className="h-4 w-4 text-[#08203E]" />
                Key Takeaways
              </p>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.checkIcon}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Body Paragraphs */}
          <div className="space-y-4 text-[15px] leading-relaxed text-slate-600">
            {article.body?.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="border-t border-slate-200 pt-5">
            <p className="text-xs leading-relaxed text-slate-500">
              Disclaimer: This article is for educational and informational purposes only and does not replace professional medical advice.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-100 bg-white px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#08203E] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0B3C6D]"
          >
            Close Reader
          </button>
        </div>
      </div>
    </div>
  )
}