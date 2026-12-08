import { Link, Navigate, useParams } from 'react-router-dom'
import { news } from '@/data/content'
import { Button, Caption, Img, PlaceholderTag, formatDate } from '@/components/ui'
import { PageHero } from '@/components/blocks'

export function News() {
  const [lead, ...rest] = news
  return (
    <>
      <PageHero lines={['News and insights.']} lead="Announcements from the group, and our view on trade between Sri Lanka and the world." />
      <section className="bg-arctic pb-24 md:pb-32">
        <div className="frame">
          <Link to={`/news/${lead.slug}`} className="group grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div className="overflow-hidden">
              <Img id={lead.image} tone="light" className="aspect-[16/10] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <Caption className="text-teal">{lead.category}</Caption>
                <Caption className="text-slate">{formatDate(lead.date)}</Caption>
                {lead.placeholder && <PlaceholderTag />}
              </div>
              <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.05] group-hover:text-teal">{lead.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate">{lead.excerpt}</p>
            </div>
          </Link>
          <ul className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {rest.map((n) => (
              <li key={n.slug}>
                <Link to={`/news/${n.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <Img id={n.image} tone="light" className="aspect-[16/10] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Caption className="text-teal">{n.category}</Caption>
                    <Caption className="text-slate">{formatDate(n.date)}</Caption>
                  </div>
                  <h3 className="mt-3 text-2xl leading-snug group-hover:text-teal">{n.title}</h3>
                  <p className="mt-2 text-slate">{n.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export function Article() {
  const { slug } = useParams()
  const a = news.find((n) => n.slug === slug)
  if (!a) return <Navigate to="/news" replace />
  return (
    <article>
      <PageHero lines={[a.title]} lead={a.excerpt} photo={a.image} caption={`${a.category} · ${formatDate(a.date)}`}>
        {a.placeholder && <div className="mt-6"><PlaceholderTag /></div>}
      </PageHero>
      <div className="bg-arctic pb-24 md:pb-32">
        <div className="frame">
          <div className="mx-auto max-w-[68ch]">
            {a.body.map((p, i) => (
              <p key={i} className={`mb-6 text-lg leading-[1.75] text-ink/85 ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-teal' : ''}`}>{p}</p>
            ))}
            <div className="mt-12 border-t border-ink/15 pt-8">
              <Button to="/news" variant="outline-dark" icon="ph:arrow-left">All news</Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
