import { useEffect, useState } from 'react'
import { client } from '../sanity'
import ContactHero from '../components/contact/ContactHero'
import ContactInfoCards from '../components/contact/ContactInfoCards'
import ContactForm from '../components/contact/ContactForm'
import ContactMap from '../components/contact/ContactMap'

const CONTACT_QUERY = `*[_type == "contactPage"][0]{
  hero {
    badgeText,
    title,
    subtitle
  },
  infoCards[] {
    _key,
    label,
    value,
    icon,
    theme,
    href
  },
  form {
    title,
    subtitle,
    inquiryTypes,
    defaultInquiryType,
    productOptions,
    submitLabel
  },
  map {
    showMap,
    eyebrow,
    title,
    embedCode
  }
}`

export default function Contact() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(CONTACT_QUERY)
      .then((res) => setData(res))
      .catch((err) => console.error('Contact page fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-white">
      <ContactHero data={data.hero} />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Info Cards */}
            <div className="lg:col-span-4">
              <ContactInfoCards cards={data.infoCards} />
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm data={data.form} />
            </div>
          </div>
        </div>
      </section>

      <ContactMap data={data.map} />
    </div>
  )
}