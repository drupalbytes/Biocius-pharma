export default function CompanyOverview({ data }) {
  if (!data) return null

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6">
            {data.eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0277BD]">
                {data.eyebrow}
              </p>
            )}

            <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#08203E] sm:text-4xl">
              {data.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {data.paragraphs?.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Mission & Vision Cards */}
          {(data.mission || data.vision) && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              {data.mission && (
                <div className="rounded-2xl border border-rose-200 bg-[#FFF5F7] p-6 sm:p-7">
                  {data.mission.badge && (
                    <span className="inline-flex rounded-full border border-rose-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8104B]">
                      {data.mission.badge}
                    </span>
                  )}
                  <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#08203E]">
                    {data.mission.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {data.mission.description}
                  </p>
                </div>
              )}

              {data.vision && (
                <div className="rounded-2xl border border-teal-200 bg-[#F0FDF9] p-6 sm:p-7">
                  {data.vision.badge && (
                    <span className="inline-flex rounded-full border border-teal-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A6E]">
                      {data.vision.badge}
                    </span>
                  )}
                  <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#08203E]">
                    {data.vision.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {data.vision.description}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}