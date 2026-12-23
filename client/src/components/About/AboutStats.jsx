import { FlaskConical, Globe, Layers, ShieldCheck } from 'lucide-react'

const STAT_ICONS = {
  flask: FlaskConical,
  layers: Layers,
  shield: ShieldCheck,
  globe: Globe,
}

const THEME_STYLES = {
  rose: 'bg-rose-50 text-[#C8104B] border-rose-100',
  teal: 'bg-teal-50 text-[#007A6E] border-teal-100',
  sky: 'bg-sky-50 text-[#0369A1] border-sky-100',
  amber: 'bg-amber-50 text-[#B45309] border-amber-100',
}

export default function AboutStats({ stats }) {
  if (!stats?.length) return null

  return (
    <section className="border-y border-slate-100 bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, idx) => {
            const IconComponent = STAT_ICONS[stat.icon] || FlaskConical
            const iconWrap = THEME_STYLES[stat.theme] || THEME_STYLES.rose
            return (
              <div key={stat._key || idx} className="flex items-center gap-4">
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${iconWrap}`}
                >
                  <IconComponent className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-2xl font-extrabold leading-none text-[#08203E]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}