export default function ProductsHero({ data }) {
  if (!data) return null

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-[#FFF8FA] via-[#F7FCFF] to-[#EEF9F7] py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="max-w-3xl">
          {data.badgeText && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0277BD] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#00A896]" />
              {data.badgeText}
            </span>
          )}

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#08203E] sm:text-5xl">
            {data.title}
          </h1>

          {data.subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {data.subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}