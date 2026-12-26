import { CertificationStrip } from '@/components/home/CertificationStrip'
import { CinematicHero } from '@/components/home/CinematicHero'
import { ExportProcess } from '@/components/home/ExportProcess'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { FinalCta } from '@/components/home/FinalCta'
import { GlobalMarkets } from '@/components/home/GlobalMarkets'
import { IntroSection } from '@/components/home/IntroSection'
import { QualitySection } from '@/components/home/QualitySection'
import { WhyChoose } from '@/components/home/WhyChoose'
import { Seo } from '@/components/seo/Seo'
import { siteUrl } from '@/config/brand'
import { useContent } from '@/lib/content'

export function HomePage() {
  const { brand } = useContent()
  const origin = siteUrl()
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    legalName: brand.legalName,
    description: brand.shortDescription,
    areaServed: 'Worldwide',
    knowsAbout: ['Bulk spices', 'Moringa powder', 'Beetroot powder', 'Botanical powders', 'Agricultural export'],
  }
  if (origin) jsonLd.url = origin
  if (brand.email) jsonLd.email = brand.email
  if (brand.phone) jsonLd.telephone = brand.phone

  return (
    <>
      <Seo path="/" jsonLd={jsonLd} />
      <CinematicHero />
      <IntroSection />
      <FeaturedProducts />
      <QualitySection />
      <CertificationStrip />
      <GlobalMarkets />
      <WhyChoose />
      <ExportProcess />
      <FinalCta />
    </>
  )
}
