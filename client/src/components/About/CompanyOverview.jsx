import { urlFor } from '../../sanity'

export default function CompanyOverview({ data }) {
  if (!data) return null

  const leadership = data.leadership || []

  const getInitials = (name = '') =>
    name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* TOP ROW: Company Overview (Left) + Leadership Cards (Right) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text Content */}
          <div className={leadership.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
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

          {/* Right Column: Leadership Cards (Top Image, Name, Position) */}
          {leadership.length > 0 && (
            <div className="lg:col-span-6">
              {data.leadershipTitle && (
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007A6E]">
                  {data.leadershipTitle}
                </p>
              )}

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {leadership.map((leader, idx) => (
                  <div
                    key={leader._key || idx}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    {/* Top Image */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#08203E] to-[#007A6E]">
                      {leader.image ? (
                        <img
                          src={
                            typeof leader.image === 'string'
                              ? leader.image
                              : urlFor(leader.image).width(600).height(450).url()
                          }
                          alt={leader.name}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-3xl font-extrabold tracking-wide text-white/90">
                          {getInitials(leader.name)}
                        </div>
                      )}
                    </div>

                    {/* Name & Position */}
                    <div className="p-4 text-center">
                      <h3 className="text-base font-extrabold text-[#08203E] sm:text-lg">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#0277BD] sm:text-sm">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM ROW: Full-width Mission & Vision Cards */}
        {(data.mission || data.vision) && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12">
            {data.mission && (
              <div className="rounded-2xl border border-rose-200 bg-[#FFF5F7] p-6 sm:p-8">
                {data.mission.badge && (
                  <span className="inline-flex rounded-full border border-rose-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8104B]">
                    {data.mission.badge}
                  </span>
                )}
                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#08203E] sm:text-2xl">
                  {data.mission.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {data.mission.description}
                </p>
              </div>
            )}

            {data.vision && (
              <div className="rounded-2xl border border-teal-200 bg-[#F0FDF9] p-6 sm:p-8">
                {data.vision.badge && (
                  <span className="inline-flex rounded-full border border-teal-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A6E]">
                    {data.vision.badge}
                  </span>
                )}
                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#08203E] sm:text-2xl">
                  {data.vision.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {data.vision.description}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}