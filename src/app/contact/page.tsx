import PageHeader from '@/components/PageHeader'
import ContactForm from '@/components/ContactForm'

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: '#FFFFFF' }} className="min-h-screen">
      <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-14">
        <PageHeader title="Get in Touch" />

        <div className="space-y-6">
          <p className="font-serif-body text-lg text-[#1A1A1A] leading-[1.8]">
            For pitches, story tips, corrections, press inquiries, or anything else — the form is the right door.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
