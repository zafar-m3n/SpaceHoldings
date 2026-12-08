import { Link } from 'react-router-dom'
import { brands, groupCompanies } from '@/data/content'
import { divisionBySlug } from '@/data/divisions'
import { Caption, PlaceholderTag } from '@/components/ui'
import { CtaBand, PageHero, SectionHeading } from '@/components/blocks'

export default function BrandsPartners() {
  return (
    <>
      <PageHero
        lines={['The brands', 'we work with.']}
        lead="International brands we represent or distribute in Sri Lanka, and the partners who help us take Sri Lankan products abroad."
      />

      <section className="bg-arctic pb-24 md:pb-32">
        <div className="frame">
          <div className="flex justify-end"><PlaceholderTag /></div>
          <ul className="mt-6 grid grid-cols-2 border-t border-l border-ink/15 md:grid-cols-3 lg:grid-cols-4">
            {brands.map((b) => {
              const d = divisionBySlug[b.division]
              return (
                <li key={b.name} className="group relative grid aspect-[4/3] place-items-center border-r border-b border-ink/15 p-6 transition-colors hover:bg-white">
                  <span className="font-display text-2xl font-semibold tracking-tight text-ink/70 transition-colors group-hover:text-ink">{b.name}</span>
                  <Link to={`/businesses/${d.slug}`} className="caption absolute bottom-4 left-5 text-slate hover:text-teal">{d.short}</Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="frame">
          <SectionHeading title="Group companies." />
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

      <CtaBand title="Want your brand on this list?" text="Tell us about your products and the market you want to reach in Sri Lanka." primary={{ to: '/partnerships?role=brand#enquire', label: 'Start a brand enquiry' }} />
    </>
  )
}
