import { ArrowRight, Snowflake } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBar: 'border-t-[#D91656]',
    textAccent: 'text-[#C8104B]',
    pill: 'border-rose-300 text-[#C8104B] bg-white',
    link: 'text-[#C8104B] hover:text-rose-800',
  },
  teal: {
    topBar: 'border-t-[#008C7E]',
    textAccent: 'text-[#007A6E]',
    pill: 'border-teal-300 text-[#007A6E] bg-white',
    link: 'text-[#007A6E] hover:text-teal-900',
  },
  sky: {
    topBar: 'border-t-[#0284C7]',
    textAccent: 'text-[#0369A1]',
    pill: 'border-sky-300 text-[#0369A1] bg-white',
    link: 'text-[#0369A1] hover:text-sky-900',
  },
  amber: {
    topBar: 'border-t-[#D97706]',
    textAccent: 'text-[#B45309]',
    pill: 'border-amber-300 text-[#B45309] bg-white',
    link: 'text-[#B45309] hover:text-amber-900',
  },
}

export default function FeaturedFormulations({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-slate-50/70 py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8104B]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>
          </div>
          {data.ctaLabel && (
            <a
              href={data.ctaHref || '/products'}
              onClick={(e) => handleLinkClick(e, data.ctaHref || '/products')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0277BD] transition hover:text-[#08203E]"
            >
              {data.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.products?.map((product, idx) => {
            const t = THEME_STYLES[product.theme] || THEME_STYLES.rose
            return (
              <div
                key={product._key || idx}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 bg-white p-6 shadow-xs transition hover:shadow-md ${t.topBar}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${t.pill}`}
                    >
                      {product.rxBadge || 'Rx'}
                    </span>
                    {product.coldChainBadge ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-[#007A6E]">
                        <Snowflake className="h-3.5 w-3.5" />
                        {product.coldChainBadge}
                      </span>
                    ) : (
                      product.dosageForm && (
                        <span className="text-xs font-medium text-slate-500">
                          {product.dosageForm}
                        </span>
                      )
                    )}
                  </div>

                  <h3 className={`text-xl font-extrabold ${t.textAccent}`}>{product.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{product.composition}</p>

                  {product.strengths?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.strengths.map((str, sIdx) => (
                        <span
                          key={sIdx}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {str}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-semibold text-slate-600">{product.category}</span>
                  <a
                    href={product.href || '/products'}
                    onClick={(e) => handleLinkClick(e, product.href || '/products')}
                    className={`inline-flex items-center gap-1 font-bold ${t.link}`}
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}