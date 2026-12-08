import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { divisionBySlug, divisions } from '@/data/divisions'
import { groupCompanies } from '@/data/content'
import { Button, Caption, Headline, Icon, Img } from '@/components/ui'
import { CtaBand, PageHero, SectorIndex } from '@/components/blocks'

export function Businesses() {
  return (
    <>
      <PageHero
        lines={['Nine businesses.', 'One group.']}
        lead="From beauty brands and mobile devices to gemstones, seafood and property, each business connects Sri Lanka with opportunity, at home or abroad."
      />
      <section className="bg-arctic pb-24 md:pb-36">
        <div className="frame"><SectorIndex /></div>
      </section>
      <CtaBand title="Not sure which business you need?" text="Send one enquiry and tell us what you are looking for. We will pass it to the right team." primary={{ to: '/contact', label: 'Send an enquiry' }} secondary={null} />
    </>
  )
}

export function BusinessDetail() {
  const { slug } = useParams()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const d = divisionBySlug[slug]
  if (!d) return <Navigate to="/businesses" replace />
  const i = divisions.indexOf(d)
  const more = [1, 2, 3].map((k) => divisions[(i + k) % divisions.length])
  const company = groupCompanies.find((g) => g.division === d.slug)

  return (
    <>
      <section ref={ref} className="dark relative flex min-h-[88svh] items-end overflow-hidden bg-night text-arctic">
        <motion.div style={{ y }} className="absolute inset-0">
          <Img id={d.image} alt={d.short} eager className="h-full w-full" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/10" />
        <div className="frame relative pt-40 pb-16 md:pb-20">
          <Link to="/businesses" className="inline-flex items-center gap-2 text-[15px] text-mist hover:text-arctic">
            <Icon icon="ph:arrow-left" className="size-4" /> Our businesses
          </Link>
          <Headline lines={[d.name]} className="mt-6 max-w-5xl text-[clamp(2.6rem,6.2vw,5.5rem)] leading-[0.98]" />
          {d.subBrand && <p className="mt-5 text-lg text-foam">Including {d.subBrand}</p>}
        </div>
      </section>

      <article className="bg-arctic py-20 md:py-32">
        <div className="frame grid gap-x-20 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.02em]">{d.intro}</p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate">{d.summary}</p>
            {company && (
              <div className="mt-12 border-l-2 border-teal pl-6">
                <h2 className="text-xl">{company.name}</h2>
                <p className="mt-2 text-slate">{company.text}</p>
              </div>
            )}
          </div>
          <aside className="lg:border-l lg:border-ink/15 lg:pl-12">
            <h2 className="text-2xl">What we do</h2>
            <ul className="mt-6 border-t border-ink/15">
              {d.focus.map((f) => (
                <li key={f} className="flex items-center gap-4 border-b border-ink/15 py-4 text-lg">
                  <span className="size-1.5 shrink-0 bg-teal" aria-hidden="true" />{f}
                </li>
              ))}
            </ul>
            <Button to={`/contact?business=${d.slug}#enquire`} className="mt-10 w-full sm:w-auto">Enquire about {d.short}</Button>
          </aside>
        </div>
      </article>

      <section className="bg-paper py-20 md:py-28">
        <div className="frame">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)]">More from the group</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link to={`/businesses/${m.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <Img id={m.image} tag={false} tone="light" className="aspect-[3/2] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="mt-5 flex items-center justify-between gap-4 text-xl group-hover:text-teal">
                    {m.name}<Icon icon="ph:arrow-right" className="size-5 shrink-0" />
                  </h3>
                  <Caption className="mt-2 block text-slate">{m.focus.slice(0, 2).join(' · ')}</Caption>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
