import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Mail,
  Package,
  Pill,
  ShieldCheck,
  Snowflake,
  Thermometer,
} from 'lucide-react'
import { client } from '../sanity'

const PRODUCTS_LIST_QUERY = `*[_type == "productsPage"][0]{
  products[] {
    _key,
    code,
    name,
    composition,
    category,
    theme,
    rxBadge,
    rxModalBadge,
    dosageForm,
    coldChainBadge,
    packSize,
    strengths,
    indications,
    dosageGuidance,
    storageInstructions
  }
}`

function toSlug(text = '') {
  return text
    .toLowerCase()
    .replace(/[®™]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default function ProductDetail() {
  const { slug } = useParams()
  const location = useLocation()
  const stateProduct = location.state?.product || null

  const [product, setProduct] = useState(stateProduct)
  const [loading, setLoading] = useState(!stateProduct)

  useEffect(() => {
    if (stateProduct && toSlug(stateProduct.name || stateProduct.code) === slug) {
      setProduct(stateProduct)
      setLoading(false)
      if (stateProduct.name) {
        document.title = `${stateProduct.name} | Biocius Pharma`
      }
      return
    }

    setLoading(true)
    client
      .fetch(PRODUCTS_LIST_QUERY)
      .then((res) => {
        const list = res?.products || []
        const found = list.find(
          (p) =>
            toSlug(p.name) === slug ||
            toSlug(p.code) === slug ||
            p._key === slug
        )
        setProduct(found || null)
        if (found?.name) {
          document.title = `${found.name} | Biocius Pharma`
        }
      })
      .catch((err) => {
        console.error('Product detail fetch error:', err)
        setProduct(null)
      })
      .finally(() => setLoading(false))
  }, [slug, stateProduct])

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6">
        <div className="animate-pulse space-y-6">
          <div className="h-5 w-36 rounded-full bg-slate-200" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="h-72 rounded-3xl bg-slate-200 lg:col-span-5" />
            <div className="space-y-4 lg:col-span-7">
              <div className="h-8 w-3/4 rounded-xl bg-slate-200" />
              <div className="h-5 w-1/2 rounded-xl bg-slate-200" />
              <div className="h-24 w-full rounded-2xl bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#08203E]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Is URL par koi published product nahi mila. Please check karein ki product
          Sanity Studio mein published hai aur uska slug sahi hai.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#08203E] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0B3C6D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-100 bg-gradient-to-br from-[#F4FAFF] via-[#FAFBFD] to-[#F2FBF9] py-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0277BD] transition hover:text-[#08203E]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left: Visual Card */}
            <div className="lg:col-span-5">
              <div className="flex aspect-square flex-col items-center justify-center rounded-3xl border border-slate-200 bg-gradient-to-br from-[#F8FAFC] to-[#F0F7FF] p-8 text-center shadow-xs">
                <span className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[#08203E] text-white shadow-md">
                  <Pill className="h-10 w-10" />
                </span>
                {product.code && (
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#0277BD]">
                    {product.code}
                  </p>
                )}
                <p className="mt-2 text-xl font-extrabold text-[#08203E]">
                  {product.name}
                </p>
                {product.dosageForm && (
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {product.dosageForm}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Details */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {product.category && (
                    <span className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-[#007A6E]">
                      {product.category}
                    </span>
                  )}
                  {(product.rxModalBadge || product.rxBadge) && (
                    <span className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-bold text-[#C8104B]">
                      {product.rxModalBadge || product.rxBadge}
                    </span>
                  )}
                  {product.coldChainBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold text-[#0369A1]">
                      <Snowflake className="h-3.5 w-3.5" />
                      {product.coldChainBadge}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-[#08203E] sm:text-4xl">
                  {product.name}
                </h1>

                {product.composition && (
                  <p className="mt-2 text-base font-semibold text-slate-700">
                    {product.composition}
                  </p>
                )}
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {product.packSize && (
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <Package className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                        Pack Size
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#08203E]">
                        {product.packSize}
                      </p>
                    </div>
                  </div>
                )}

                {product.storageInstructions && (
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <Thermometer className="mt-0.5 h-5 w-5 shrink-0 text-[#008C7E]" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                        Storage
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#08203E]">
                        {product.storageInstructions}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Strengths */}
              {product.strengths?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#08203E]">
                    Available Strengths
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.strengths.map((st, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#08203E]"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Indications */}
              {product.indications && (
                <div className="rounded-2xl border border-teal-100 bg-[#F0FDF9] p-5">
                  <h2 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007A6E]">
                    <ShieldCheck className="h-4 w-4" />
                    Clinical Indications
                  </h2>
                  {Array.isArray(product.indications) ? (
                    <ul className="space-y-2">
                      {product.indications.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C7E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-relaxed text-slate-700">
                      {product.indications}
                    </p>
                  )}
                </div>
              )}

              {/* Dosage Guidance */}
              {product.dosageGuidance && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#08203E]">
                    <ClipboardList className="h-4 w-4 text-[#0284C7]" />
                    Dosage Guidance
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {product.dosageGuidance}
                  </p>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#08203E] via-[#0B4A6E] to-[#00897B] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
                >
                  <Mail className="h-4 w-4" />
                  Request Sample / Trade Inquiry
                </Link>

                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#08203E] transition hover:bg-slate-50"
                >
                  View All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}