import { useSearchParams } from 'react-router-dom'
import { topics } from '@/data/site'
import { faqs, partnerStations } from '@/data/content'
import { Accordion, EnquiryForm, PageHero, SectionHeading, Steps } from '@/components/blocks'

const models = [
  { title: 'Dealership & distribution', text: 'Exclusive dealerships and wholesale distribution for your products across Sri Lanka.' },
  { title: 'Brand representation', text: 'We represent your brand locally: market entry, relationships and presence on the ground.' },
  { title: 'Sourcing & export', text: 'International sourcing, and export of Sri Lankan products such as gems, seafood and textiles.' },
  { title: 'Investment & joint ventures', text: 'Co-investment and joint ventures in new and growing businesses across our sectors.' },
]

export default function Partnerships() {
  const [params] = useSearchParams()
  const role = params.get('role')
  const partnerTopics = [topics.brand, topics.buyer, topics.investor, topics.supplier, topics.general]

  return (
    <>
      <PageHero
        tone="dark"
        lines={['Bring your brand', 'to Sri Lanka.']}
        lead="We connect international brands and manufacturers with the Sri Lankan market, and Sri Lankan products with buyers abroad."
        photo="partnerships-hero"
        photoAlt="Two executives shaking hands"
      />

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame">
          <SectionHeading title="Four ways to work with us." lead="Each partnership is shaped around the product and the market. These are the models we start from." />
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {models.map((m) => (
              <div key={m.title} className="border-t-2 border-ink pt-6">
                <h3 className="text-2xl">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark bg-deep py-24 text-arctic md:py-32">
        <div className="frame">
          <SectionHeading dark title="From first message to launch." />
          <div className="mt-16"><Steps dark items={partnerStations} /></div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 bg-paper py-24 md:py-32">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">Start the conversation.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
              Tell us about the brand or product, where it is made, and the market you want to reach. The partnerships team replies by email.
            </p>
          </div>
          <EnquiryForm
            subject="Partnership enquiry"
            topics={partnerTopics}
            defaultTopic={topics[role] ?? ''}
            messageLabel="Tell us about the brand or proposal"
            submitLabel="Send partnership enquiry"
          />
        </div>
      </section>

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">Questions partners ask.</h2>
          <Accordion items={[faqs[1], faqs[2], faqs[4]].map((f) => ({ title: f.q, body: f.a }))} />
        </div>
      </section>
    </>
  )
}
