import { ArrowRight, Calendar, Clock } from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBar: 'border-t-[#D91656]',
    badge: 'border-rose-200 bg-rose-50 text-[#C8104B]',
    link: 'text-[#C8104B] group-hover:text-rose-800',
  },
  sky: {
    topBar: 'border-t-[#0284C7]',
    badge: 'border-sky-200 bg-sky-50 text-[#0369A1]',
    link: 'text-[#0369A1] group-hover:text-sky-900',
  },
  amber: {
    topBar: 'border-t-[#F59E0B]',
    badge: 'border-amber-200 bg-amber-50 text-[#B45309]',
    link: 'text-[#B45309] group-hover:text-amber-900',
  },
  teal: {
    topBar: 'border-t-[#008C7E]',
    badge: 'border-teal-200 bg-teal-50 text-[#007A6E]',
    link: 'text-[#007A6E] group-hover:text-teal-900',
  },
}

export default function ArticleCard({ article, onSelect }) {
  const t = THEME_STYLES[article.theme] || THEME_STYLES.rose

  return (
    <article
      onClick={() => onSelect(article)}
      className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 border-t-4 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${t.topBar}`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-bold ${t.badge}`}>
            {article.category}
          </span>
          {article.readTime && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          )}
        </div>

        <h2 className="text-xl font-extrabold leading-snug text-[#08203E] transition group-hover:text-[#0277BD]">
          {article.title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          {article.date}
        </span>

        <span className={`inline-flex items-center gap-1 font-bold transition ${t.link}`}>
          Read article
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}