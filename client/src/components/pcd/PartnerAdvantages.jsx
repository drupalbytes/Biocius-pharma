import { Gift, ShieldCheck, TrendingUp, Truck } from 'lucide-react'

const ICONS = {
  shield: ShieldCheck,
  gift: Gift,
  trendingUp: TrendingUp,
  truck: Truck,
}

const THEME_STYLES = {
  rose: { card: 'bg-[#FFF5F7] border-rose-200', iconBg: 'bg-[#E11D48]' },
  teal: { card: 'bg-[#F0FDF9] border-teal-200', iconBg: 'bg-[#008C7E]' },
  sky: { card: 'bg-[#F0F7FF] border-sky-200', iconBg: 'bg-[#0284C7]' },
  amber: { card: 'bg-[#FFFBEB] border-amber-200', iconBg: 'bg-[#F59E0B]' },
}

export default function PartnerAdvantages({ data }) {
  if (!data || !data.items?.length) return null

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          {data.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007F78]">
              {data.eyebrow}
            </p>
          )}
          {data.title && (
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, idx) => {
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
                <h3 className="mt-6 text-lg font-extrabold text-[#08203E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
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