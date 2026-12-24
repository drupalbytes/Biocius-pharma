import { ArrowRight, Globe } from 'lucide-react'

export default function PcdBanner({ data, onNavigate }) {
  if (!data) return null

  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061E3D] via-[#0B3C6D] to-[#00897B] px-6 py-12 text-white shadow-xl sm:px-10 lg:px-14 lg:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
            {/* Left Column: Text */}
            <div className="max-w-2xl">
              {data.eyebrow && (
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
                  <Globe className="h-4 w-4" />
                  {data.eyebrow}
                </p>
              )}

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {data.title}
              </h2>

              {data.description && (
                <p className="mt-4 text-base leading-relaxed text-slate-200/95">
                  {data.description}
                </p>
              )}
            </div>

            {/* Right Column: CTA Actions */}
            <div className="flex shrink-0 flex-col items-start gap-3.5 lg:items-center">
              {data.primaryCta?.label && (
                <a
                  href={data.primaryCta.href || '/contact'}
                  onClick={(e) => handleLinkClick(e, data.primaryCta.href || '/contact')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#08203E] shadow-md transition hover:bg-slate-100"
                >
                  {data.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}

              {data.secondaryCta?.label && (
                <a
                  href={data.secondaryCta.href || '/pcd-distribution'}
                  onClick={(e) => handleLinkClick(e, data.secondaryCta.href || '/pcd-distribution')}
                  className="whitespace-nowrap text-xs font-semibold text-white underline underline-offset-4 transition hover:text-cyan-200"
                >
                  {data.secondaryCta.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}