import { ArrowRight, FileUp } from 'lucide-react'
import { urlFor } from '../../sanity'

export default function CareersHero({ data, onViewOpenings, onSubmitCv }) {
  if (!data) return null

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F9F9] via-white to-[#E6F4F3] py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-6">
          {data.badgeText && (
            <span className="inline-flex items-center rounded-full border border-[#007F78]/20 bg-[#DDF2F0] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#007F78]">
              {data.badgeText}
            </span>
          )}

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B2244] sm:text-4xl lg:text-5xl">
            {data.title}
          </h1>

          {data.subtitle && (
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {data.subtitle}
            </p>
          )}

          {/* Hero Buttons (Matching Home Page Pill Design) */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {data.primaryCta?.label && (
              <button
                type="button"
                onClick={onViewOpenings}
                className="group inline-flex items-center gap-2 rounded-full bg-[#007F78] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#006661] active:scale-[0.98]"
              >
                {data.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            )}

            {data.secondaryCta?.label && (
              <button
                type="button"
                onClick={onSubmitCv}
                className="inline-flex items-center gap-2 rounded-full border border-[#0B2244]/25 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#0B2244] backdrop-blur-sm transition hover:border-[#007F78] hover:bg-white hover:text-[#007F78] active:scale-[0.98]"
              >
                <FileUp className="h-4 w-4" />
                {data.secondaryCta.label}
              </button>
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
            {data.image ? (
              <img
                src={urlFor(data.image).width(1200).height(800).url()}
                alt={data.title || 'Biocius Pharma Careers'}
                className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[380px]"
              />
            ) : (
              <div className="flex h-[260px] w-full items-center justify-center bg-gradient-to-br from-[#0B2244] to-[#007F78] text-sm font-semibold text-white/80 sm:h-[340px] lg:h-[380px]">
                Upload Team Image in Sanity Studio
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}