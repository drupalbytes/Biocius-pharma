import { Filter, Search } from 'lucide-react'

export default function ProductFilterSidebar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categoryCounts,
  selectedDosageForm,
  setSelectedDosageForm,
  dosageForms,
}) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:sticky lg:top-24">
      <div className="mb-6 flex items-center gap-2 text-sm font-extrabold text-[#08203E]">
        <Filter className="h-4 w-4 text-[#0277BD]" />
        Filter Catalog
      </div>

      {/* Search Rx */}
      <div className="mb-6">
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
          Search Rx
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Brand or molecule..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#0277BD] focus:ring-2 focus:ring-sky-100"
          />
        </div>
      </div>

      {/* Therapeutic Category */}
      <div className="mb-6">
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
          Therapeutic Category
        </p>
        <div className="space-y-2">
          {categoryCounts.map((cat) => {
            const isActive = selectedCategory === cat.name
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                  isActive
                    ? 'border-[#08203E] bg-[#08203E] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{cat.name}</span>
                <span className={isActive ? 'text-cyan-200' : 'text-slate-400'}>
                  {cat.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dosage Form */}
      <div>
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
          Dosage Form
        </label>
        <select
          value={selectedDosageForm}
          onChange={(e) => setSelectedDosageForm(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-[#08203E] outline-none transition focus:border-[#0277BD] focus:ring-2 focus:ring-sky-100"
        >
          <option value="All">All Dosage Forms</option>
          {dosageForms.map((form) => (
            <option key={form} value={form}>
              {form}
            </option>
          ))}
        </select>
      </div>
    </aside>
  )
}