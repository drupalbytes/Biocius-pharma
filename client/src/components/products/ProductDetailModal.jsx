import { useEffect } from 'react'
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Info,
  Package,
  Thermometer,
  X,
} from 'lucide-react'

const THEME_STYLES = {
  rose: {
    topBorder: 'border-t-[#D91656]',
    headerBg: 'bg-[#FFF5F7]',
    title: 'text-[#C8104B]',
    rxPill: 'border-rose-200 bg-white text-[#C8104B]',
    strengthPill: 'border-rose-200 bg-rose-50 text-[#C8104B]',
    checkIcon: 'text-[#C8104B]',
  },
  teal: {
    topBorder: 'border-t-[#008C7E]',
    headerBg: 'bg-[#F0FDF9]',
    title: 'text-[#007A6E]',
    rxPill: 'border-teal-200 bg-white text-[#007A6E]',
    strengthPill: 'border-teal-200 bg-teal-50 text-[#007A6E]',
    checkIcon: 'text-[#007A6E]',
  },
  sky: {
    topBorder: 'border-t-[#0284C7]',
    headerBg: 'bg-[#F0F7FF]',
    title: 'text-[#0369A1]',
    rxPill: 'border-sky-200 bg-white text-[#0369A1]',
    strengthPill: 'border-sky-200 bg-sky-50 text-[#0369A1]',
    checkIcon: 'text-[#0369A1]',
  },
  amber: {
    topBorder: 'border-t-[#F59E0B]',
    headerBg: 'bg-[#FFFBEB]',
    title: 'text-[#B45309]',
    rxPill: 'border-amber-200 bg-white text-[#B45309]',
    strengthPill: 'border-amber-200 bg-amber-50 text-[#B45309]',
    checkIcon: 'text-[#B45309]',
  },
}

export default function ProductDetailModal({ product, onClose, onNavigate }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  if (!product) return null

  const t = THEME_STYLES[product.theme] || THEME_STYLES.rose

  const handleInquiry = () => {
    onClose()
    if (onNavigate) onNavigate('/contact')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061E3D]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-t-4 bg-white shadow-2xl ${t.topBorder}`}
      >
        {/* Modal Header */}
        <div className={`flex items-start justify-between gap-4 px-6 py-6 sm:px-8 ${t.headerBg}`}>
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className={`rounded-full border px-3 py-0.5 ${t.rxPill}`}>
                {product.rxModalBadge || 'Rx Only'}
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-slate-600">
                {product.category}
              </span>
              {product.code && (
                <span className="ml-1 font-semibold tracking-wider text-slate-500">
                  {product.code}
                </span>
              )}
            </div>

            <h2 className={`text-2xl font-extrabold sm:text-3xl ${t.title}`}>
              {product.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{product.composition}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-xs transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 sm:px-8">
          {/* Dosage Form & Pack Size */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                <Box className="h-3.5 w-3.5" />
                Dosage Form
              </p>
              <p className="mt-1.5 text-sm font-extrabold text-[#08203E]">
                {product.dosageForm}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                <Package className="h-3.5 w-3.5" />
                Pack Size
              </p>
              <p className="mt-1.5 text-sm font-extrabold text-[#08203E]">
                {product.packSize || 'Standard Pack'}
              </p>
            </div>
          </div>

          {/* Available Strengths */}
          {product.strengths?.length > 0 && (
            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#08203E]">
                Available Strengths
              </p>
              <div className="flex flex-wrap gap-2">
                {product.strengths.map((str, idx) => (
                  <span
                    key={idx}
                    className={`rounded-full border px-3.5 py-1 text-xs font-bold ${t.strengthPill}`}
                  >
                    {str}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Clinical Indications & Overview */}
          {product.indications?.length > 0 && (
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#08203E]">
                Clinical Indications & Overview
              </p>
              <ul className="space-y-2.5">
                {product.indications.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.checkIcon}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Dosage Guidance & Storage Instructions */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {product.dosageGuidance && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#08203E]">
                  <Info className="h-3.5 w-3.5 text-slate-500" />
                  Dosage Guidance
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {product.dosageGuidance}
                </p>
              </div>
            )}

            {product.storageInstructions && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#08203E]">
                  <Thermometer className="h-3.5 w-3.5 text-slate-500" />
                  Storage Instructions
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {product.storageInstructions}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleInquiry}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#08203E] via-[#0B4A6E] to-[#00897B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Send Trade Inquiry
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}