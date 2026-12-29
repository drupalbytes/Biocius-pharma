import { Award, GraduationCap, Network, ShieldCheck } from 'lucide-react'

const ICON_MAP = {
  network: Network,
  'graduation-cap': GraduationCap,
  'shield-check': ShieldCheck,
  award: Award,
}

export default function CareersBenefits({ data }) {
  if (!data) return null

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16">
      <div className="mb-10 text-center">
        {data.eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#007F78]">
            {data.eyebrow}
          </p>
        )}
        <h2 className="mt-2 text-2xl font-extrabold text-[#0B2244] sm:text-3xl">
          {data.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.items?.map((item, idx) => {
          const Icon = ICON_MAP[item.icon] || Network
          return (
            <div
              key={item._key || idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#007F78]/40 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4F3] text-[#007F78]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0B2244]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}