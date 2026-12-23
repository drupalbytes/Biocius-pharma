import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react'

const ICONS = {
  building: Building2,
  mail: Mail,
  phone: Phone,
  clock: Clock,
}

const THEME_STYLES = {
  rose: { card: 'bg-[#FFF5F7] border-rose-200', iconBg: 'bg-[#E11D48]' },
  sky: { card: 'bg-[#F0F7FF] border-sky-200', iconBg: 'bg-[#0284C7]' },
  teal: { card: 'bg-[#F0FDF9] border-teal-200', iconBg: 'bg-[#008C7E]' },
  amber: { card: 'bg-[#FFFBEB] border-amber-200', iconBg: 'bg-[#F59E0B]' },
}

const HIGHLIGHTS = [
  'WHO-GMP & ISO 9001:2015 aligned quality standards',
  'District-wise monopoly PCD franchise rights',
  'Cold-chain compliant 2°C–8°C dispatch support',
  'Fast response within 1 business day',
]

export default function ContactInfoCards({ cards }) {
  if (!cards?.length) return null

  return (
    <div className="space-y-4">
      {cards.map((card, idx) => {
        const IconComponent = ICONS[card.icon] || Building2
        const t = THEME_STYLES[card.theme] || THEME_STYLES.rose

        const content = (
          <div
            className={`flex items-start gap-4 rounded-2xl border p-5 transition hover:shadow-md ${t.card}`}
          >
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${t.iconBg}`}
            >
              <IconComponent className="h-5 w-5" />
            </span>

            <div className="min-w-0">
              {card.label && (
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  {card.label}
                </p>
              )}
              <p className="mt-1 text-sm font-extrabold leading-snug text-[#08203E] break-words">
                {card.value}
              </p>
            </div>
          </div>
        )

        return card.href ? (
          <a key={card._key || idx} href={card.href} className="block">
            {content}
          </a>
        ) : (
          <div key={card._key || idx}>{content}</div>
        )
      })}

      {/* Extra Balance Card: Why Partner / Quick Assurance */}
      <div className="rounded-2xl border border-[#0B3C6D]/15 bg-gradient-to-br from-[#061E3D] via-[#0A3562] to-[#005B94] p-6 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-teal-300">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-300">
              Partner Desk
            </p>
            <h3 className="text-base font-extrabold leading-tight">
              Dedicated Trade Support
            </h3>
          </div>
        </div>

        <ul className="mt-5 space-y-2.5">
          {HIGHLIGHTS.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-100"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-white/15 pt-4 text-[11px] font-medium text-cyan-100">
          For urgent franchise or institutional inquiries, please call our desk during business hours.
        </div>
      </div>
    </div>
  )
}