import { MapPin } from 'lucide-react'

function getMapSrc(input = '') {
  const trimmed = input.trim()
  if (!trimmed) return ''
  // If user pasted a full <iframe> snippet, extract its src attribute
  const srcMatch = trimmed.match(/src=["']([^"']+)["']/i)
  if (srcMatch?.[1]) return srcMatch[1]
  // Otherwise, assume it's a direct embed URL
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return ''
}

export default function ContactMap({ data }) {
  if (!data || data.showMap === false) return null

  const mapSrc = getMapSrc(data.embedCode)
  if (!mapSrc) return null

  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:pb-20">
      {(data.eyebrow || data.title) && (
        <div className="mb-6">
          {data.eyebrow && (
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#007F78]">
              <MapPin className="h-3.5 w-3.5" />
              {data.eyebrow}
            </p>
          )}
          {data.title && (
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B2244] sm:text-3xl">
              {data.title}
            </h2>
          )}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
        <iframe
          src={mapSrc}
          title={data.title || 'Biocius Pharma Location Map'}
          className="h-[340px] w-full border-0 sm:h-[420px]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}