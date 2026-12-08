import { jobs, values } from '@/data/content'
import { Caption, PlaceholderTag } from '@/components/ui'
import { EnquiryForm, PageHero, SectionHeading } from '@/components/blocks'

const field = 'w-full border-0 border-b border-ink/35 bg-transparent px-0 py-3 text-[16px] text-ink outline-none focus:border-teal'

export default function Careers() {
  return (
    <>
      <PageHero
        lines={['Grow with a', 'growing group.']}
        lead="Nine sectors means room to learn, move between industries and take on real responsibility early."
        photo="careers-hero"
        photoAlt="Team working together in an office"
      />

      <section className="dark bg-night py-24 text-arctic md:py-32">
        <div className="frame">
          <SectionHeading dark title="How we work." lead="We are a young group with big plans, and we look for people who share these values." />
          <dl className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {values.slice(0, 4).map((v) => (
              <div key={v.title} className="border-t border-foam/40 pt-6">
                <dt className="font-display text-2xl font-semibold">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-mist">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">Current openings</h2>
            <PlaceholderTag />
          </div>
          <ul className="mt-12 border-t border-ink/15">
            {jobs.map((j) => (
              <li key={j.title} className="grid items-baseline gap-x-10 gap-y-2 border-b border-ink/15 py-7 md:grid-cols-[1.3fr_1fr_auto]">
                <h3 className="text-2xl">{j.title}</h3>
                <p className="text-slate">{j.team}</p>
                <Caption className="text-teal">{j.location} · {j.type}</Caption>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="scroll-mt-20 bg-paper py-24 md:py-32">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">Apply, or introduce yourself.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">Choose a role, or tell us where you would fit. Add a link to your CV.</p>
          </div>
          <EnquiryForm
            subject="Job application"
            topics={[...jobs.map((j) => j.title), 'General application']}
            showDivision={false}
            messageLabel="About you"
            submitLabel="Send application"
            extraFields={
              <label className="grid gap-1 sm:col-span-2">
                <span className="text-sm font-semibold text-ink">Link to CV or LinkedIn</span>
                <input type="url" name="cv" className={field} placeholder="https://" />
              </label>
            }
          />
        </div>
      </section>
    </>
  )
}
