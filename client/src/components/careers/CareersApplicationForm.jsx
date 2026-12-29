import { useState } from 'react'
import { ArrowRight, CheckCircle2, Upload } from 'lucide-react'

export default function CareersApplicationForm({
  data,
  jobs = [],
  sectionRef,
  selectedRole,
  setSelectedRole,
  submitted,
  setSubmitted,
}) {
  const [fileName, setFileName] = useState('')

  if (!data) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    // Web3Forms connect karna ho to import.meta.env.VITE_WEB3FORMS_KEY use karein
    setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="apply-form"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 lg:p-10">
        <h2 className="text-xl font-extrabold text-[#0B2244] sm:text-2xl">
          {data.title}
        </h2>
        {data.subtitle && (
          <p className="mt-1.5 text-sm text-slate-600">{data.subtitle}</p>
        )}

        {submitted ? (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm font-medium text-[#006661]">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            Thank you! Your application for <strong>{selectedRole}</strong> has been received.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#007F78] focus:ring-2 focus:ring-[#007F78]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#007F78] focus:ring-2 focus:ring-[#007F78]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Phone
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#007F78] focus:ring-2 focus:ring-[#007F78]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Position / Area of Interest
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#007F78] focus:ring-2 focus:ring-[#007F78]/15"
              >
                <option value="General Application">General Application</option>
                {jobs.map((job, idx) => (
                  <option key={job._key || idx} value={job.title}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Upload Resume / CV (PDF, DOC)
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-[#007F78] hover:text-[#007F78]">
                <Upload className="h-4 w-4 shrink-0" />
                <span className="truncate">{fileName || 'Choose File'}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                />
              </label>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2244] via-[#0B4A6E] to-[#007F78] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                {data.buttonText || 'Submit Application'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}