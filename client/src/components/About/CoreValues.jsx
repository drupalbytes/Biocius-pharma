import { ArrowRight } from 'lucide-react'

const THEME_STYLES = {
  rose: { cardBg: 'bg-[#FFF5F7]', topBar: 'border-t-[#D91656]' },
  teal: { cardBg: 'bg-[#F0FDF9]', topBar: 'border-t-[#008C7E]' },
  sky: { cardBg: 'bg-[#F0F7FF]', topBar: 'border-t-[#0284C7]' },
  amber: { cardBg: 'bg-[#FFFBEB]', topBar: 'border-t-[#F59E0B]' },
}

export default function CoreValues({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-white pt-14 pb-6 lg:pt-16 lg:pb-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            {data.eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0277BD]">
                {data.eyebrow}
              </p>
            )}
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>
          </div>

          {data.ctaLabel && (
            <a
              href={data.ctaHref || '/quality'}
              onClick={(e) => handleLinkClick(e, data.ctaHref || '/quality')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0277BD] transition hover:text-[#08203E]"
            >
              {data.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items?.map((item, idx) => {
            const t = THEME_STYLES[item.theme] || THEME_STYLES.rose
            return (
              <div
                key={item._key || idx}
                className={`rounded-2xl border border-slate-200 border-t-4 p-6 transition hover:shadow-md ${t.cardBg} ${t.topBar}`}
              >
                <p className="text-xs font-bold text-slate-400">{item.number}</p>
                <h3 className="mt-2 text-lg font-extrabold text-[#08203E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}