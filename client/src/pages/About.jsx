import { useEffect, useState } from 'react'
import { client } from '../sanity'
import AboutHero from '../components/About/AboutHero'
import CompanyOverview from '../components/About/CompanyOverview'
import AboutStats from '../components/About/AboutStats'
import CoreValues from '../components/About/CoreValues'
import LeadershipStatement from '../components/About/LeadershipStatement'

const ABOUT_QUERY = `*[_type == "aboutPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
  overview {
    eyebrow,
    title,
    paragraphs,
    leadershipTitle,
    leadership[] {
      _key,
      name,
      role,
      image
    },
    mission { badge, title, description },
    vision { badge, title, description }
  },
  stats[] {
    _key,
    value,
    label,
    icon,
    theme
  },
  coreValues {
    eyebrow,
    title,
    ctaLabel,
    ctaHref,
    items[] {
      _key,
      number,
      title,
      description,
      theme
    }
  },
  leadership {
    eyebrow,
    quote,
    authorName,
    authorSubtitle
  }
}`

export default function About({ onNavigate }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(ABOUT_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('About page fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-white">
      <AboutHero data={data.hero} />
      <CompanyOverview data={data.overview} />
      <AboutStats stats={data.stats} />
      <CoreValues data={data.coreValues} onNavigate={onNavigate} />
      <LeadershipStatement data={data.leadership} />
    </div>
  )
}