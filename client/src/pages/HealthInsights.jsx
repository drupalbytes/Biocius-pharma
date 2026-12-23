import { useEffect, useMemo, useState } from 'react'
import { client } from '../sanity'
import InsightsHero from '../components/insights/InsightsHero'
import ArticleCard from '../components/insights/ArticleCard'
import ArticleReaderModal from '../components/insights/ArticleReaderModal'

const INSIGHTS_QUERY = `*[_type == "insightsPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
  articles[] {
    _key,
    title,
    category,
    theme,
    date,
    readTime,
    excerpt,
    keyTakeaways,
    body
  }
}`

export default function HealthInsights() {
  const [data, setData] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState(null)

  useEffect(() => {
    client
      .fetch(INSIGHTS_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Health Insights fetch error:', err))
  }, [])

  const articles = data?.articles || []

  const categories = useMemo(() => {
    const unique = [...new Set(articles.map((a) => a.category).filter(Boolean))]
    return ['All', ...unique]
  }, [articles])

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles
    return articles.filter((a) => a.category === selectedCategory)
  }, [articles, selectedCategory])

  if (!data) return null

  return (
    <div className="bg-white">
      <InsightsHero data={data.hero} />

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap items-center gap-2.5 border-b border-slate-100 pb-6">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                    isActive
                      ? 'border-[#08203E] bg-[#08203E] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, idx) => (
                <ArticleCard
                  key={article._key || idx}
                  article={article}
                  onSelect={setActiveArticle}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
              <p className="text-sm font-semibold text-slate-600">
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {activeArticle && (
        <ArticleReaderModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
        />
      )}
    </div>
  )
}