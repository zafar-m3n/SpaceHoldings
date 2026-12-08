import { site } from '@/data/site'
import { groupCompanies, leaders, milestones, values } from '@/data/content'
import { Caption, Img, PlaceholderTag, Photo } from '@/components/ui'
import { CtaBand, PageHero, SectionHeading } from '@/components/blocks'

export default function About() {
  return (
    <>
      <PageHero
        lines={['Built in Sri Lanka.', 'Made for the world.']}
        lead={`Established in ${site.founded}, Space Holdings is an emerging diversified group connecting industries, partners and markets.`}
        photo="about-hero"
        photoAlt="Office building exterior"
      />

      <section className="bg-arctic pb-24 md:pb-32">
        <div className="frame grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.04]">Our story</h2>
          <div className="grid gap-6 text-lg leading-relaxed text-slate md:columns-2 md:block md:gap-10 [&>p]:mb-6 [&>p]:break-inside-avoid">
            {site.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="dark bg-night py-24 text-arctic md:py-36">
        <div className="frame grid gap-16 lg:grid-cols-2">
          {[['Our vision', site.vision], ['Our mission', site.mission]].map(([t, body]) => (
            <blockquote key={t} className="border-l-2 border-tide pl-8">
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.02em]">&ldquo;{body}&rdquo;</p>
              <footer className="mt-5"><Caption className="text-mist">{t}</Caption></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame">
          <SectionHeading title="Our journey so far." />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {milestones.map((m) => (
              <li key={m.year} className="border-t-2 border-ink pt-6">
                <span className="font-display text-4xl font-semibold text-teal">{m.year}</span>
                <h3 className="mt-4 text-2xl">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="frame grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.04]">What we stand for.</h2>
            <Photo id="about-story" alt="Business partners in a meeting" ratio="aspect-[4/5]" tone="light" className="mt-10 hidden lg:block" />
          </div>
          <dl className="border-t border-ink/15">
            {values.map((v) => (
              <div key={v.title} className="grid gap-x-10 gap-y-2 border-b border-ink/15 py-8 md:grid-cols-[13rem_1fr]">
                <dt className="font-display text-2xl font-semibold">{v.title}</dt>
                <dd className="text-lg leading-relaxed text-slate">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-arctic py-24 md:py-32">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.04]">Leadership</h2>
            <PlaceholderTag />
          </div>
          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((l, i) => (
              <li key={i}>
                <Img id={l.image} alt={l.placeholder ? '' : l.name} tone="light" className="aspect-[4/5] w-full" />
                <h3 className="mt-5 text-xl">{l.name}</h3>
                <p className="mt-1 text-slate">{l.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="frame">
          <SectionHeading title="The group." />
          <ul className="mt-14 grid gap-10 md:grid-cols-2">
            {groupCompanies.map((g) => (
              <li key={g.name} className="border-t-2 border-ink pt-6">
                <h3 className="text-2xl">{g.name}</h3>
                <Caption className="mt-2 block text-teal">{g.role}</Caption>
                <p className="mt-4 leading-relaxed text-slate">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
