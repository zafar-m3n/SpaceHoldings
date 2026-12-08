import { useSearchParams } from 'react-router-dom'
import { site, topics } from '@/data/site'
import { divisionBySlug } from '@/data/divisions'
import { Caption, PlaceholderTag } from '@/components/ui'
import { EnquiryForm, PageHero } from '@/components/blocks'

export default function Contact() {
  const [params] = useSearchParams()
  const division = divisionBySlug[params.get('business')]?.name ?? ''
  const role = params.get('role')
  const c = site.contact
  const channels = [
    { label: 'Call', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    { label: 'WhatsApp', value: c.whatsappDisplay, href: `https://wa.me/${c.whatsapp}` },
    { label: 'Email', value: c.email, href: `mailto:${c.email}` },
    { label: 'Hours', value: c.hours },
  ]

  return (
    <>
      <PageHero
        lines={["Let's start", 'a conversation.']}
        lead="Brands, buyers, partners, customers, suppliers and press: tell us what your enquiry is about and it will reach the right team."
      />

      <section id="enquire" className="scroll-mt-20 bg-paper py-20 md:py-28">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl">Reach us directly</h2>
              {c.placeholder && <PlaceholderTag />}
            </div>
            <dl className="mt-8 border-t border-ink/15">
              {channels.map((ch) => (
                <div key={ch.label} className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-ink/15 py-5">
                  <Caption as="dt" className="text-slate">{ch.label}</Caption>
                  <dd className="font-display text-lg font-semibold">
                    {ch.href ? (
                      <a href={ch.href} target={ch.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="hover:text-teal">{ch.value}</a>
                    ) : ch.value}
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-ink/15 py-5">
                <Caption as="dt" className="text-slate">Office</Caption>
                <dd>
                  <address className="not-italic leading-relaxed">
                    {c.address.map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                </dd>
              </div>
            </dl>
            <iframe
              title="Map showing the head office area"
              src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
              className="mt-8 h-64 w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <EnquiryForm subject="Contact form" defaultTopic={topics[role] ?? ''} defaultDivision={division} />
        </div>
      </section>
    </>
  )
}
