import { Award, FileCheck2, ShieldCheck, Snowflake } from 'lucide-react'

const ICONS = {
  shield: ShieldCheck,
  award: Award,
  snowflake: Snowflake,
  fileCheck: FileCheck2,
}

const THEME_STYLES = {
  rose: {
    card: 'bg-[#FFF5F7] border-rose-200',
    iconBg: 'bg-[#E11D48]',
  },
  sky: {
    card: 'bg-[#F0F7FF] border-sky-200',
    iconBg: 'bg-[#0284C7]',
  },
  teal: {
    card: 'bg-[#F0FDF9] border-teal-200',
    iconBg: 'bg-[#008C7E]',
  },
  amber: {
    card: 'bg-[#FFFBEB] border-amber-200',
    iconBg: 'bg-[#F59E0B]',
  },
}

export default function QualityStandards({ standards }) {
  if (!standards?.length) return null

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((item, idx) => {
            const IconComponent = ICONS[item.icon] || ShieldCheck
            const t = THEME_STYLES[item.theme] || THEME_STYLES.rose

            return (
              <div
                key={item._key || idx}
                className={`rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${t.card}`}
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-xs ${t.iconBg}`}
                >
                  <IconComponent className="h-6 w-6" />
                </span>

                <h2 className="mt-6 text-xl font-extrabold leading-snug text-[#08203E]">
                  {item.title}
                </h2>

                {item.subtitle && (
                  <p className="mt-1 text-xs font-bold text-[#08203E]">
                    {item.subtitle}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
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