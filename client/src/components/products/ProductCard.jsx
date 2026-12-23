import { ArrowRight, Snowflake } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBar: 'border-t-[#D91656]',
    textAccent: 'text-[#C8104B]',
    pill: 'border-rose-200 bg-rose-50 text-[#C8104B]',
    link: 'text-[#C8104B] group-hover:text-rose-800',
    strengthBg: 'bg-slate-50 border-slate-200 text-slate-700',
  },
  teal: {
    topBar: 'border-t-[#008C7E]',
    textAccent: 'text-[#007A6E]',
    pill: 'border-teal-200 bg-teal-50 text-[#007A6E]',
    link: 'text-[#007A6E] group-hover:text-teal-900',
    strengthBg: 'bg-slate-50 border-slate-200 text-slate-700',
  },
  sky: {
    topBar: 'border-t-[#0284C7]',
    textAccent: 'text-[#0369A1]',
    pill: 'border-sky-200 bg-sky-50 text-[#0369A1]',
    link: 'text-[#0369A1] group-hover:text-sky-900',
    strengthBg: 'bg-slate-50 border-slate-200 text-slate-700',
  },
  amber: {
    topBar: 'border-t-[#F59E0B]',
    textAccent: 'text-[#B45309]',
    pill: 'border-amber-200 bg-amber-50 text-[#B45309]',
    link: 'text-[#B45309] group-hover:text-amber-900',
    strengthBg: 'bg-amber-50/50 border-amber-100 text-slate-700',
  },
}

export default function ProductCard({ product, onSelect }) {
  const t = THEME_STYLES[product.theme] || THEME_STYLES.rose

  return (
    <div
      onClick={() => onSelect(product)}
      className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 border-t-4 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${t.topBar}`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-bold ${t.pill}`}>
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
            {product.strengths.map((str, idx) => (
              <span
                key={idx}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${t.strengthBg}`}
              >
                {str}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
        <span className="font-semibold text-slate-600">{product.category}</span>
        <span className={`inline-flex items-center gap-1 font-bold transition ${t.link}`}>
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  )
}