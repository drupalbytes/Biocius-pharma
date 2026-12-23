import { ArrowRight, Map } from 'lucide-react'

const REGION_THEMES = {
  teal: { topBar: 'border-t-[#008C7E]', cardBg: 'bg-[#F6FDFB]' },
  sky: { topBar: 'border-t-[#0284C7]', cardBg: 'bg-[#F6FAFF]' },
  rose: { topBar: 'border-t-[#D91656]', cardBg: 'bg-[#FFF8FA]' },
  amber: { topBar: 'border-t-[#F59E0B]', cardBg: 'bg-[#FFFDF5]' },
}

const STATUS_BADGES = {
  Open: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Limited: 'border-amber-200 bg-amber-50 text-amber-700',
  Closed: 'border-slate-200 bg-slate-100 text-slate-600',
}

export default function TerritoryMatrix({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-white pt-6 pb-14 lg:pt-8 lg:pb-16">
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
              href={data.ctaHref || '/contact'}
              onClick={(e) => handleLinkClick(e, data.ctaHref || '/contact')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0277BD] transition hover:text-[#08203E]"
            >
              {data.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.regions?.map((region, idx) => {
            const t = REGION_THEMES[region.theme] || REGION_THEMES.teal
            const statusClass = STATUS_BADGES[region.status] || STATUS_BADGES.Open
            return (
              <div
                key={region._key || idx}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 p-6 transition hover:shadow-md sm:p-7 ${t.cardBg} ${t.topBar}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-xl font-extrabold text-[#08203E]">
                      {region.name}
                    </h3>
                    {region.status && (
                      <span
                        className={`rounded-full border px-3 py-0.5 text-xs font-bold ${statusClass}`}
                      >
                        {region.status}
                      </span>
                    )}
                  </div>

                  {region.subtitle && (
                    <p className="mt-3 text-sm text-slate-600">{region.subtitle}</p>
                  )}

                  {region.states?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {region.states.map((state, sIdx) => (
                        <span
                          key={sIdx}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                        >
                          {state}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {region.buttonLabel && (
                  <div className="mt-6 border-t border-slate-200/70 pt-5">
                    <a
                      href={region.buttonHref || '/contact'}
                      onClick={(e) => handleLinkClick(e, region.buttonHref || '/contact')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#08203E] transition hover:border-[#08203E] hover:bg-[#08203E] hover:text-white"
                    >
                      {region.buttonLabel}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}