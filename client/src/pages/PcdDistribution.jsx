import { useEffect, useState } from 'react'
import { client } from '../sanity'
import PcdHero from '../components/pcd/PcdHero'
import PartnerAdvantages from '../components/pcd/PartnerAdvantages'
import TerritoryMatrix from '../components/pcd/TerritoryMatrix'
import OnboardingFlow from '../components/pcd/OnboardingFlow'

const PCD_QUERY = `*[_type == "pcdPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
  advantages {
    eyebrow,
    title,
    items[] {
      _key,
      title,
      description,
      icon,
      theme
    }
  },
  territories {
    eyebrow,
    title,
    ctaLabel,
    ctaHref,
    regions[] {
      _key,
      name,
      status,
      subtitle,
      states,
      buttonLabel,
      buttonHref,
      theme
    }
  },
  onboarding {
    eyebrow,
    title,
    steps[] {
      _key,
      stepNumber,
      title,
      description
    }
  }
}`

export default function PcdDistribution({ onNavigate }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(PCD_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('PCD page fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-white">
      <PcdHero data={data.hero} />
      <PartnerAdvantages data={data.advantages} />
      <TerritoryMatrix data={data.territories} onNavigate={onNavigate} />
      <OnboardingFlow data={data.onboarding} />
    </div>
  )
}