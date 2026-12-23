import { useEffect, useState } from 'react'
import { client } from '../sanity'
import QualityHero from '../components/quality/QualityHero'
import QualityStandards from '../components/quality/QualityStandards'
import QualityPipeline from '../components/quality/QualityPipeline'

const QUALITY_QUERY = `*[_type == "qualityPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
  standards[] {
    _key,
    title,
    subtitle,
    description,
    icon,
    theme
  },
  pipeline {
    eyebrow,
    title,
    steps[] {
      _key,
      stepNumber,
      title,
      description,
      theme
    }
  }
}`

export default function Quality() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(QUALITY_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Quality page fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-white">
      <QualityHero data={data.hero} />
      <QualityStandards standards={data.standards} />
      <QualityPipeline data={data.pipeline} />
    </div>
  )
}