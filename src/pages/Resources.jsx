import { brochures, faqs } from '@/data/content'
import { site } from '@/data/site'
import { Caption, Icon, PlaceholderTag } from '@/components/ui'
import { Accordion, PageHero } from '@/components/blocks'

const policies = [
  {
    id: 'privacy',
    title: 'Privacy policy',
    body: [
      `${site.legalName} collects the details you send through this website (such as your name, email, phone number and message) only to respond to your enquiry or application.`,
      'We do not sell your personal information. We keep it only as long as needed for the purpose it was given, and you may ask us to update or delete it at any time.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of use',
    body: [
      'The content on this website is provided for general information about the Space Holdings group and may change without notice.',
      `All logos, names and content are the property of ${site.legalName} unless stated otherwise, and may not be reused without permission.`,
    ],
  },
]

export default function Resources() {
  return (
    <>
      <PageHero lines={['Resources.']} lead="Brochures to download, answers to common questions, and how we handle your information." />

      <section id="brochures" className="scroll-mt-20 bg-arctic pb-24 md:pb-32">
        <div className="frame">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-10">
            <h2 className="text-3xl">Brochures</h2>
            <PlaceholderTag />
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {brochures.map((b) => (
              <li key={b.title} className="flex flex-col bg-white p-8">
                <Icon icon="ph:file-pdf" className="size-8 text-teal" />
                <h3 className="mt-8 text-2xl">{b.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-slate">{b.text}</p>
                {b.file ? (
                  <a href={b.file} download className="mt-8 inline-flex items-center gap-2 font-semibold text-teal hover:underline">
                    Download PDF <Icon icon="ph:download-simple" className="size-4" />
                  </a>
                ) : (
                  <Caption className="mt-8 text-slate">Coming soon</Caption>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-20 bg-paper py-24 md:py-32">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">Questions, answered.</h2>
          <Accordion items={faqs.map((f) => ({ title: f.q, body: f.a }))} />
        </div>
      </section>

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame grid gap-16 lg:grid-cols-2">
          {policies.map((p) => (
            <div key={p.id} id={p.id} className="scroll-mt-24 border-t-2 border-ink pt-8">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl">{p.title}</h2>
                <PlaceholderTag />
              </div>
              {p.body.map((t, i) => <p key={i} className="mt-5 leading-relaxed text-slate">{t}</p>)}
              <p className="mt-5 text-[15px] text-slate">Summary only. Have the full policy reviewed by a legal adviser before launch.</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
