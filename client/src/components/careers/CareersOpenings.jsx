import { useEffect, useState } from 'react'
import { Briefcase, Clock, MapPin } from 'lucide-react'

export default function CareersOpenings({ data, sectionRef, onApply }) {
  const divisions = data?.divisions || ['All Divisions']
  const [activeDivision, setActiveDivision] = useState(divisions[0])

  useEffect(() => {
    if (divisions.length) {
      setActiveDivision(divisions[0])
    }
  }, [data?.divisions])

  if (!data) return null

  const jobs = data.jobs || []
  const filteredJobs =
    activeDivision === 'All Divisions'
      ? jobs
      : jobs.filter((job) => job.division === activeDivision)

  return (
    <section
      ref={sectionRef}
      id="open-positions"
      className="border-y border-slate-100 bg-slate-50/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="text-center">
          {data.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#007F78]">
              {data.eyebrow}
            </p>
          )}
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B2244] sm:text-3xl">
            {data.title}
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {divisions.map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setActiveDivision(div)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                activeDivision === div
                  ? 'bg-[#007F78] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-[#007F78] hover:text-[#007F78]'
              }`}
            >
              {div}
            </button>
          ))}
        </div>

        {/* Job Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job, idx) => (
            <div
              key={job._key || idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#007F78]/40 hover:shadow-md"
            >
              <div>
                <h3 className="text-base font-bold leading-snug text-[#0B2244]">
                  {job.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                  {job.type && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {job.type}
                    </span>
                  )}
                  {job.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {job.location}
                    </span>
                  )}
                  {job.experience && (
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                      Experience: {job.experience}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                {job.urgent ? (
                  <span className="rounded-md bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600">
                    Urgent
                  </span>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => onApply(job.title)}
                  className="rounded-lg bg-[#007F78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#006661] sm:text-sm"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}