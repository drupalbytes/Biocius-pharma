import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

export default function ContactForm({ data }) {
  const inquiryTypes = data?.inquiryTypes || [
    'Trade / Bulk Order',
    'PCD Franchise',
    'Product Sample',
    'General',
  ]
  const productOptions = data?.productOptions || ['All / Multiple Products']

  const [formState, setFormState] = useState({
    inquiryType: data?.defaultInquiryType || inquiryTypes[0],
    fullName: '',
    company: '',
    phone: '',
    email: '',
    state: '',
    city: '',
    product: productOptions[0],
    message:
      'Hello Biocius Pharma team, I am interested in applying for PCD Franchise / Monopoly Rights. Please share district availability, product price list, and promotional kit details.',
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    // Only allow digits up to 10 characters for phone
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
      setFormState((prev) => ({ ...prev, phone: digitsOnly }))
      if (fieldErrors.phone) {
        setFieldErrors((prev) => ({ ...prev, phone: '' }))
      }
      return
    }

    setFormState((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errors = {}

    if (!formState.fullName.trim()) {
      errors.fullName = 'Please enter your full name.'
    }

    if (!/^[6-9]\d{9}$/.test(formState.phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errors.email = 'Enter a valid email address.'
    }

    if (!formState.state) {
      errors.state = 'Please select your state.'
    }

    if (!formState.city.trim()) {
      errors.city = 'Please enter your city or district.'
    }

    if (!formState.message.trim()) {
      errors.message = 'Please enter your message.'
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) return

    setSubmitting(true)

    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })

    const whatsappText = encodeURIComponent(
      `Hello ${formState.fullName.trim()}, thank you for contacting Biocius Pharma regarding ${formState.inquiryType}.`
    )
    const whatsappLink = `https://wa.me/91${formState.phone}?text=${whatsappText}`

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `New ${formState.inquiryType} Inquiry - Biocius Pharma`,
          from_name: 'Biocius Pharma Website',
          '🕒 Submitted At (IST)': submittedAt,
          '📌 Inquiry Type': formState.inquiryType,
          '👤 Full Name': formState.fullName.trim(),
          '🏥 Company / Clinic': formState.company.trim() || 'N/A',
          '📞 Phone': `+91 ${formState.phone}`,          
          '✉️ Email': formState.email.trim(),
          '🗺️ State': formState.state,
          '📍 City / District': formState.city.trim(),
          '💊 Product of Interest': formState.product,
          '📝 Message': formState.message.trim(),
          '💬 Reply on WhatsApp': whatsappLink,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitted(true)
      } else {
        setError(result.message || 'Could not send inquiry. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#008C7E]" />
        <h2 className="mt-4 text-2xl font-extrabold text-[#08203E]">
          Inquiry Received
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you for reaching out to Biocius Pharma. Our corporate desk typically responds within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setFieldErrors({})
            setFormState((prev) => ({
              ...prev,
              fullName: '',
              company: '',
              phone: '',
              email: '',
              state: '',
              city: '',
            }))
          }}
          className="mt-6 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-[#08203E] transition hover:bg-slate-50"
        >
          Send Another Inquiry
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#08203E] sm:text-3xl">
          {data?.title || 'Send a trade, PCD, or sample inquiry'}
        </h2>
        {data?.subtitle && (
          <p className="mt-1.5 text-sm text-slate-500">{data.subtitle}</p>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Inquiry Type Pills */}
        <div>
          <label className="mb-2.5 block text-xs font-bold text-[#08203E]">
            Select Inquiry Type
          </label>
          <div className="flex flex-wrap gap-2.5">
            {inquiryTypes.map((type) => {
              const isActive = formState.inquiryType === type
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFormState((prev) => ({ ...prev, inquiryType: type }))
                  }
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                    isActive
                      ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {type}
                </button>
              )
            })}
          </div>
        </div>

        {/* Name & Company */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formState.fullName}
              onChange={handleChange}
              placeholder="Dr. / Mr. / Ms."
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
                fieldErrors.fullName
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                  : 'border-slate-200 focus:border-[#0284C7] focus:ring-sky-100'
              }`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="company"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              Company / Clinic
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={formState.company}
              onChange={handleChange}
              placeholder="Hospital, Clinic or Agency"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
            />
          </div>
        </div>

        {/* Phone & Email (Separate with Validation) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              Phone Number *
            </label>
            <div
              className={`flex items-center overflow-hidden rounded-xl border bg-white transition focus-within:ring-2 ${
                fieldErrors.phone
                  ? 'border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-100'
                  : 'border-slate-200 focus-within:border-[#0284C7] focus-within:ring-sky-100'
              }`}
            >
              <span className="border-r border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-600">
                +91
              </span>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={formState.phone}
                onChange={handleChange}
                placeholder="9876543210"
                className="w-full bg-white px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none"
              />
            </div>
            {fieldErrors.phone && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formState.email}
              onChange={handleChange}
              placeholder="name@email.com"
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
                fieldErrors.email
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                  : 'border-slate-200 focus:border-[#0284C7] focus:ring-sky-100'
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        {/* State & City (Separate) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="state"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              State *
            </label>
            <select
              id="state"
              name="state"
              required
              value={formState.state}
              onChange={handleChange}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium outline-none transition focus:ring-2 ${
                formState.state ? 'text-[#08203E]' : 'text-slate-400'
              } ${
                fieldErrors.state
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                  : 'border-slate-200 focus:border-[#0284C7] focus:ring-sky-100'
              }`}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st} className="text-[#08203E]">
                  {st}
                </option>
              ))}
            </select>
            {fieldErrors.state && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {fieldErrors.state}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="city"
              className="mb-1.5 block text-xs font-bold text-[#08203E]"
            >
              City / District *
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              value={formState.city}
              onChange={handleChange}
              placeholder="e.g. Muzaffarpur"
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
                fieldErrors.city
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                  : 'border-slate-200 focus:border-[#0284C7] focus:ring-sky-100'
              }`}
            />
            {fieldErrors.city && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {fieldErrors.city}
              </p>
            )}
          </div>
        </div>

        {/* Product of Interest */}
        <div>
          <label
            htmlFor="product"
            className="mb-1.5 block text-xs font-bold text-[#08203E]"
          >
            Product of Interest (Optional)
          </label>
          <select
            id="product"
            name="product"
            value={formState.product}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#08203E] outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
          >
            {productOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-bold text-[#08203E]"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formState.message}
            onChange={handleChange}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
              fieldErrors.message
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                : 'border-slate-200 focus:border-[#0284C7] focus:ring-sky-100'
            }`}
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#08203E] via-[#0B4A6E] to-[#00897B] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                {data?.submitLabel || 'Submit Inquiry'}
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}