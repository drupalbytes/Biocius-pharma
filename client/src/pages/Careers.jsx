import { useEffect, useRef, useState } from 'react'
import { client } from '../sanity'
import CareersHero from '../components/careers/CareersHero'
import CareersBenefits from '../components/careers/CareersBenefits'
import CareersOpenings from '../components/careers/CareersOpenings'
import CareersApplicationForm from '../components/careers/CareersApplicationForm'

const CAREERS_QUERY = `*[_type == "careersPage"][0]{
  hero {
    badgeText,
    title,
    subtitle,
    image,
    primaryCta { label, href },
    secondaryCta { label, href }
  },
  benefits {
    eyebrow,
    title,
    items[] {
      _key,
      icon,
      title,
      description
    }
  },
  openings {
    eyebrow,
    title,
    divisions,
    jobs[] {
      _key,
      title,
      division,
      type,
      location,
      experience,
      urgent
    }
  },
  applicationForm {
    title,
    subtitle,
    buttonText
  }
}`

export default function Careers() {
  const [data, setData] = useState(null)
  const [selectedRole, setSelectedRole] = useState('General Application')
  const [submitted, setSubmitted] = useState(false)

  const openingsRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    client
      .fetch(CAREERS_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Careers page fetch error:', err))
  }, [])

  if (!data) return null

  const scrollToOpenings = () => {
    openingsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToForm = (roleTitle = 'General Application') => {
    setSelectedRole(roleTitle)
    setSubmitted(false)
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-white text-[#0B2244]">
      <CareersHero
        data={data.hero}
        onViewOpenings={scrollToOpenings}
        onSubmitCv={() => scrollToForm('General Application')}
      />
      <CareersBenefits data={data.benefits} />
      <CareersOpenings
        data={data.openings}
        sectionRef={openingsRef}
        onApply={scrollToForm}
      />
      <CareersApplicationForm
        data={data.applicationForm}
        jobs={data.openings?.jobs || []}
        sectionRef={formRef}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
        submitted={submitted}
        setSubmitted={setSubmitted}
      />
    </div>
  )
}