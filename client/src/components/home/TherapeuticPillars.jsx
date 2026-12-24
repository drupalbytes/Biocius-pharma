import { ArrowRight, Baby, ChevronRight, Heart, Sparkles, Stethoscope } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    cardBg: 'bg-[#FFF5F7]',
    cardBorder: 'border-rose-200',
    iconBg: 'bg-[#D91656] text-white',
    textAccent: 'text-[#C8104B]',
    link: 'text-[#C8104B] hover:text-rose-800',
  },
  teal: {
    cardBg: 'bg-[#F0FDF9]',
    cardBorder: 'border-teal-200',
    iconBg: 'bg-[#008C7E] text-white',
    textAccent: 'text-[#007A6E]',
    link: 'text-[#007A6E] hover:text-teal-900',
  },
  sky: {
    cardBg: 'bg-[#F0F7FF]',
    cardBorder: 'border-sky-200',
    iconBg: 'bg-[#0284C7] text-white',
    textAccent: 'text-[#0369A1]',
    link: 'text-[#0369A1] hover:text-sky-900',
  },
  amber: {
    cardBg: 'bg-[#FFFBEB]',
    cardBorder: 'border-amber-200',
    iconBg: 'bg-[#F59E0B] text-white',
    textAccent: 'text-[#B45309]',
    link: 'text-[#B45309] hover:text-amber-900',
  },
}

const PILLAR_ICONS = {
  heart: Heart,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  baby: Baby,
}

export default function TherapeuticPillars({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-white py-10 lg:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0277BD]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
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
          {data.pillars?.map((pillar, idx) => {
            const t = THEME_STYLES[pillar.theme] || THEME_STYLES.rose
            const IconComponent = PILLAR_ICONS[pillar.icon] || Heart
            return (
              <a
                key={pillar._key || idx}
                href={pillar.href || '/products'}
                onClick={(e) => handleLinkClick(e, pillar.href || '/products')}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${t.cardBg} ${t.cardBorder}`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-xs ${t.iconBg}`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <span className={`text-xs font-bold ${t.textAccent}`}>
                      {pillar.countLabel}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#08203E]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
                <div className={`mt-6 inline-flex items-center gap-1 text-sm font-bold ${t.link}`}>
                  {pillar.ctaLabel || 'View products'}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}