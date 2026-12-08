import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '@/data/content'
import { divisionBySlug } from '@/data/divisions'
import { Button, Caption, Icon, PlaceholderTag, Photo } from '@/components/ui'
import { CtaBand, PageHero } from '@/components/blocks'

export function Projects() {
  return (
    <>
      <PageHero lines={['Projects across', 'the group.']} lead="From property development to export programmes: work underway and delivered across our businesses." />
      <section className="bg-arctic pb-24 md:pb-32">
        <div className="frame">
          <div className="flex justify-end"><PlaceholderTag /></div>
          <ul className="mt-6 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {projects.map((p, i) => {
              const d = divisionBySlug[p.division]
              return (
                <li key={p.slug} className={i % 2 === 1 ? 'md:mt-24' : ''}>
                  <Link to={`/projects/${p.slug}`} className="group block">
                    <Photo id={p.image} alt="" ratio="aspect-[4/3]" tone="light" />
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Caption className="text-teal">{d.short}</Caption>
                      <Caption className="text-slate">{p.status} · {p.year}</Caption>
                    </div>
                    <h2 className="mt-3 flex items-center gap-3 text-2xl group-hover:text-teal md:text-3xl">
                      {p.title} <Icon icon="ph:arrow-right" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </h2>
                    <p className="mt-1 text-slate">{p.location}</p>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <Navigate to="/projects" replace />
  const d = divisionBySlug[p.division]
  const facts = [['Business', d.short], ['Location', p.location], ['Year', p.year], ['Status', p.status]]
  return (
    <>
      <PageHero lines={[p.title]} photo={p.image}>
        {p.placeholder && <div className="mt-6"><PlaceholderTag /></div>}
      </PageHero>
      <section className="bg-arctic pb-24 md:pb-32">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <dl className="border-t border-ink/15">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/15 py-4">
                <Caption as="dt" className="pt-1 text-slate">{k}</Caption>
                <dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="max-w-2xl text-xl leading-relaxed text-slate">
              Project write-up to come: the brief, the work done, and the result. Add real project details and photography before launch.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to={`/businesses/${d.slug}`} variant="outline-dark">About {d.short}</Button>
              <Button to="/projects" variant="outline-dark" icon="ph:arrow-left">All projects</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
