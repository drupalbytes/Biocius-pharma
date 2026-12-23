import { ArrowRight, Calendar, Clock } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBar: 'border-t-[#D91656]',
    pill: 'border-rose-300 text-[#C8104B] bg-white',
    link: 'text-[#C8104B] hover:text-rose-800',
  },
  teal: {
    topBar: 'border-t-[#008C7E]',
    pill: 'border-teal-300 text-[#007A6E] bg-white',
    link: 'text-[#007A6E] hover:text-teal-900',
  },
  sky: {
    topBar: 'border-t-[#0284C7]',
    pill: 'border-sky-300 text-[#0369A1] bg-white',
    link: 'text-[#0369A1] hover:text-sky-900',
  },
  amber: {
    topBar: 'border-t-[#D97706]',
    pill: 'border-amber-300 text-[#B45309] bg-white',
    link: 'text-[#B45309] hover:text-amber-900',
  },
}

export default function HealthInsights({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-slate-50/50 py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>
          </div>
          {data.ctaLabel && (
            <a
              href={data.ctaHref || '/health-insights'}
              onClick={(e) => handleLinkClick(e, data.ctaHref || '/health-insights')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] transition hover:text-amber-800"
            >
              {data.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.articles?.map((article, idx) => {
            const t = THEME_STYLES[article.theme] || THEME_STYLES.rose
            return (
              <article
                key={article._key || idx}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 bg-white p-6 shadow-xs transition hover:shadow-md ${t.topBar}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 text-xs">
                    <span className={`rounded-full border px-3 py-0.5 font-bold ${t.pill}`}>
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold leading-snug text-[#08203E]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </span>
                  <a
                    href={article.href || '/health-insights'}
                    onClick={(e) => handleLinkClick(e, article.href || '/health-insights')}
                    className={`inline-flex items-center gap-1 font-bold ${t.link}`}
                  >
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}