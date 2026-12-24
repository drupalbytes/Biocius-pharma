import { useEffect, useState } from 'react'
import { client } from '../sanity'
import HeroSlider from '../components/home/HeroSlider'
import HeroBanner from '../components/home/HeroBanner'
import TherapeuticPillars from '../components/home/TherapeuticPillars'
import FeaturedFormulations from '../components/home/FeaturedFormulations'
import PcdBanner from '../components/home/PcdBanner'
import HealthInsights from '../components/home/HealthInsights'

const HOME_QUERY = `*[_type == "homePage"][0]{
  heroSlider[] {
    _key,
    badge,
    title,
    subtitle,
    buttonText,
    buttonLink,
    secondaryButtonText,
    secondaryButtonLink,
    "image": image.asset->url
  },
  hero {
    badgeText,
    headingLine1,
    headingHighlight1,
    headingHighlight2,
    description,
    primaryCta,
    secondaryCta,
    stats[] { _key, value, label },
    showcase {
      title,
      subtitle,
      badge,
      footerText,
      footerLinkLabel,
      footerLinkHref,
      items[] { _key, name, subtitle, category, theme, href }
    }
  },
  therapeuticPillars {
    eyebrow,
    title,
    ctaLabel,
    ctaHref,
    pillars[] { _key, title, countLabel, description, ctaLabel, href, theme, icon }
  },
  featuredFormulations {
    eyebrow,
    title,
    ctaLabel,
    ctaHref,
    products[] {
      _key,
      rxBadge,
      coldChainBadge,
      dosageForm,
      name,
      composition,
      strengths,
      category,
      theme,
      href
    }
  },
  pcdBanner {
    eyebrow,
    title,
    description,
    primaryCta,
    secondaryCta
  },
  healthInsights {
    eyebrow,
    title,
    ctaLabel,
    ctaHref,
    articles[] { _key, category, readTime, title, excerpt, date, theme, href }
  }
}`

export default function Home({ onNavigate }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(HOME_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Home page fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-white">
      <HeroSlider slides={data.heroSlider} onNavigate={onNavigate} />
      <HeroBanner hero={data.hero} onNavigate={onNavigate} />
      <TherapeuticPillars data={data.therapeuticPillars} onNavigate={onNavigate} />
      <FeaturedFormulations data={data.featuredFormulations} onNavigate={onNavigate} />
      <PcdBanner data={data.pcdBanner} onNavigate={onNavigate} />
      <HealthInsights data={data.healthInsights} onNavigate={onNavigate} />
    </div>
  )
}