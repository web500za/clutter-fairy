import HeroSectionTwo from '@/components/hero-section-two'
import FeaturesOne from '@/components/features-one'
import FaqsSectionOne from '@/components/faqs-section-one'
import ContactSectionOne from '@/components/contact-section-one'
import FooterSection from '@/components/footer'

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        <HeroSectionTwo />
        <FeaturesOne />
        <FaqsSectionOne />
        <ContactSectionOne />
      </main>
      <FooterSection />
    </>
  )
}