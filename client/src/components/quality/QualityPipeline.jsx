const BADGE_COLORS = {
  rose: 'bg-gradient-to-br from-[#F43F5E] to-[#E11D48]',
  sky: 'bg-gradient-to-br from-[#2563EB] to-[#0284C7]',
  teal: 'bg-gradient-to-br from-[#00A896] to-[#007F78]',
  amber: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C]',
}

export default function QualityPipeline({ data }) {
  if (!data) return null

  return (
    <section className="bg-slate-50/40 pt-10 pb-16 lg:pt-12 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          {data.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007F78]">
              {data.eyebrow}
            </p>
          )}
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
            {data.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps?.map((step, idx) => {
            const badgeBg = BADGE_COLORS[step.theme] || BADGE_COLORS.rose
            return (
              <div
                key={step._key || idx}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md sm:p-7"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-xs ${badgeBg}`}
                >
                  {step.stepNumber}
                </span>

                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#08203E]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}