import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { client } from '../sanity'
import ProductsHero from '../components/products/ProductsHero'
import ProductFilterSidebar from '../components/products/ProductFilterSidebar'
import ProductCard from '../components/products/ProductCard'

const PRODUCTS_QUERY = `*[_type == "productsPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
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

export default function Products() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDosageForm, setSelectedDosageForm] = useState('All')

  useEffect(() => {
    client
      .fetch(PRODUCTS_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Products page fetch error:', err))
  }, [])

  const products = data?.products || []

  const categoryCounts = useMemo(() => {
    const counts = {}
    products.forEach((p) => {
      if (p.category) counts[p.category] = (counts[p.category] || 0) + 1
    })
    return [
      { name: 'All', count: products.length },
      ...Object.keys(counts).map((name) => ({ name, count: counts[name] })),
    ]
  }, [products])

  const dosageForms = useMemo(() => {
    return [...new Set(products.map((p) => p.dosageForm).filter(Boolean))]
  }, [products])

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.composition?.toLowerCase().includes(q) ||
        p.code?.toLowerCase().includes(q)
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory
      const matchForm = selectedDosageForm === 'All' || p.dosageForm === selectedDosageForm
      return matchSearch && matchCategory && matchForm
    })
  }, [products, searchQuery, selectedCategory, selectedDosageForm])

  const handleSelectProduct = (product) => {
    const slug = (product.name || product.code || product._key || '')
      .toLowerCase()
      .replace(/[®™]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    navigate(`/products/${slug}`, { state: { product } })
  }

  if (!data) return null

  return (
    <div className="bg-white">
      <ProductsHero data={data.hero} />

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Sidebar */}
            <div className="lg:col-span-3">
              <ProductFilterSidebar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categoryCounts={categoryCounts}
                selectedDosageForm={selectedDosageForm}
                setSelectedDosageForm={setSelectedDosageForm}
                dosageForms={dosageForms}
              />
            </div>

            {/* Right Product Grid */}
            <div className="lg:col-span-9">
              <p className="mb-5 text-xs font-medium text-slate-500">
                Showing <span className="font-bold text-[#08203E]">{filteredProducts.length}</span> of{' '}
                {products.length} formulations
              </p>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filteredProducts.map((product, idx) => (
                    <ProductCard
                      key={product._key || idx}
                      product={product}
                      onSelect={handleSelectProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                  <p className="text-sm font-semibold text-slate-600">
                    No formulations match your filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}