export default function LeadershipStatement({ data }) {
  if (!data) return null

  return (
    <section className="bg-white pt-4 pb-14 lg:pt-6 lg:pb-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061E3D] via-[#0A3562] to-[#005B94] px-6 py-10 text-white shadow-xl sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
            {/* Left Column: Eyebrow + Quote */}
            <div className="max-w-3xl">
              {data.eyebrow && (
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">
                  {data.eyebrow}
                </p>
              )}

              <blockquote className="mt-4 text-xl font-medium italic leading-relaxed text-white sm:text-2xl">
                {data.quote}
              </blockquote>
            </div>

            {/* Right Column: Author */}
            <div className="shrink-0 border-t border-white/15 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2 lg:text-right">
              <p className="text-sm font-bold text-white">{data.authorName}</p>
              {data.authorSubtitle && (
                <p className="mt-0.5 text-xs font-medium text-teal-300">
                  {data.authorSubtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}