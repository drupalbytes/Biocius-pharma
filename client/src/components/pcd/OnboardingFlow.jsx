export default function OnboardingFlow({ data }) {
  if (!data) return null

  return (
    <section className="bg-white pt-4 pb-16 lg:pt-6 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            {data.eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8104B]">
                {data.eyebrow}
              </p>
            )}
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.steps?.map((step, idx) => (
              <div
                key={step._key || idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-2xl font-extrabold text-[#0284C7]">
                  {step.stepNumber}
                </p>
                <h3 className="mt-3 text-lg font-extrabold text-[#08203E]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}