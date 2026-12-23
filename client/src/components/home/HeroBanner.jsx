import { ArrowRight, ChevronRight } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    cardBg: 'bg-[#FFF5F7]',
    cardBorder: 'border-rose-200',
    textAccent: 'text-[#C8104B]',
    pill: 'border-rose-300 text-[#C8104B] bg-white',
  },
  teal: {
    cardBg: 'bg-[#F0FDF9]',
    cardBorder: 'border-teal-200',
    textAccent: 'text-[#007A6E]',
    pill: 'border-teal-300 text-[#007A6E] bg-white',
  },
  sky: {
    cardBg: 'bg-[#F0F7FF]',
    cardBorder: 'border-sky-200',
    textAccent: 'text-[#0369A1]',
    pill: 'border-sky-300 text-[#0369A1] bg-white',
  },
  amber: {
    cardBg: 'bg-[#FFFBEB]',
    cardBorder: 'border-amber-200',
    textAccent: 'text-[#B45309]',
    pill: 'border-amber-300 text-[#B45309] bg-white',
  },
}

export default function HeroBanner({ hero, onNavigate }) {
  if (!hero) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F9FD] via-[#F9FCFF] to-[#EEF8F7] py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            {hero.badgeText && (
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-4 py-1.5 text-xs font-semibold text-[#007A6E]">
                <span className="h-2 w-2 rounded-full bg-[#00A896]" />
                {hero.badgeText}
              </span>
            )}

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#08203E] sm:text-5xl xl:text-[56px]">
              {hero.headingLine1}{' '}
              <span className="block">
                <span className="text-[#0277BD]">{hero.headingHighlight1}</span>{' '}
                <span className="text-[#00897B]">{hero.headingHighlight2}</span>
              </span>
            </h1>

            {hero.description && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {hero.description}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {hero.primaryCta?.label && (
                <a
                  href={hero.primaryCta.href || '/products'}
                  onClick={(e) => handleLinkClick(e, hero.primaryCta.href || '/products')}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#08203E] via-[#0B4A6E] to-[#00897B] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
                >
                  {hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}

              {hero.secondaryCta?.label && (
                <a
                  href={hero.secondaryCta.href || '/pcd-distribution'}
                  onClick={(e) => handleLinkClick(e, hero.secondaryCta.href || '/pcd-distribution')}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#C8104B] shadow-xs transition hover:border-rose-300 hover:bg-rose-50"
                >
                  {hero.secondaryCta.label}
                </a>
              )}
            </div>

            {/* Stats Row */}
            {hero.stats?.length > 0 && (
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-7 sm:grid-cols-4">
                {hero.stats.map((stat, idx) => (
                  <div key={stat._key || idx}>
                    <p className="text-2xl font-extrabold text-[#08203E]">{stat.value}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Featured Rx Showcase Card */}
          {hero.showcase && (
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#E11D48] via-[#0284C7] to-[#0D9488]" />

                <div className="p-5 sm:p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#08203E]">
                        {hero.showcase.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {hero.showcase.subtitle}
                      </p>
                    </div>
                    {hero.showcase.badge && (
                      <span className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-bold text-[#C8104B]">
                        {hero.showcase.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {hero.showcase.items?.map((item, idx) => {
                      const t = THEME_STYLES[item.theme] || THEME_STYLES.rose
                      return (
                        <a
                          key={item._key || idx}
                          href={item.href || '/products'}
                          onClick={(e) => handleLinkClick(e, item.href || '/products')}
                          className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition hover:-translate-y-0.5 hover:shadow-sm ${t.cardBg} ${t.cardBorder}`}
                        >
                          <div className="min-w-0">
                            <p className={`text-sm font-bold ${t.textAccent}`}>{item.name}</p>
                            <p className="mt-0.5 truncate text-xs text-slate-600">
                              {item.subtitle}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${t.pill}`}
                          >
                            {item.category}
                          </span>
                        </a>
                      )
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="text-slate-500">{hero.showcase.footerText}</span>
                    {hero.showcase.footerLinkLabel && (
                      <a
                        href={hero.showcase.footerLinkHref || '/products'}
                        onClick={(e) =>
                          handleLinkClick(e, hero.showcase.footerLinkHref || '/products')
                        }
                        className="inline-flex items-center gap-1 font-bold text-[#0277BD] transition hover:text-[#08203E]"
                      >
                        {hero.showcase.footerLinkLabel}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}