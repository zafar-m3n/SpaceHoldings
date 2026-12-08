import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { site } from '@/data/site'
import { divisionBySlug, divisions } from '@/data/divisions'
import { news, partnerStations } from '@/data/content'
import Globe from '@/components/Globe'
import { Button, Caption, Headline, Img, PlaceholderTag, Photo, TextLink, ease, formatDate } from '@/components/ui'
import { Feature, SectionHeading, Steps } from '@/components/blocks'

const featured = ['gems-jewellery', 'fisheries-seafood', 'beauty-personal-care'].map((s) => divisionBySlug[s])

function Hero() {
  return (
    <section className="dark relative overflow-hidden bg-night text-arctic">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(70% 80% at 78% 45%, rgba(13,79,84,0.75) 0%, rgba(10,19,20,0) 70%)' }}
        aria-hidden="true"
      />
      <div className="frame relative grid min-h-[100svh] items-center gap-6 pt-24 pb-10 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
        <div className="relative z-10 max-w-2xl">
          <Headline
            lines={['Connecting', 'Sri Lanka', 'with the world.']}
            className="text-[clamp(2.9rem,6.4vw,5.75rem)] leading-[0.96]"
          />
          <motion.p
            className="mt-8 max-w-lg text-lg leading-relaxed text-mist md:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Space Holdings is a diversified group headquartered in Sri Lanka. We bring international brands into the Sri Lankan market and take Sri Lankan products to buyers abroad.
          </motion.p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/partnerships">Partner with us</Button>
            <Button to="/businesses" variant="outline" icon={null}>Explore our businesses</Button>
          </div>
        </div>

        <div className="relative -mx-[clamp(1.25rem,4.5vw,4rem)] lg:mx-0 lg:-mr-[5%]">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.2 }}
          >
            <Globe className="aspect-square w-full" />
          </motion.div>
          <div className="absolute bottom-2 left-[clamp(1.25rem,4.5vw,4rem)] flex flex-wrap gap-x-6 gap-y-2 lg:left-[8%]">
            <span className="flex items-center gap-2"><span className="h-0.5 w-6 bg-arctic" /><Caption className="text-mist">Sri Lanka to the world</Caption></span>
            <span className="flex items-center gap-2"><span className="h-0.5 w-6 bg-tide" /><Caption className="text-mist">The world to Sri Lanka</Caption></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const latest = news.slice(0, 3)
  return (
    <>
      <Hero />

      {/* Who we are */}
      <section className="bg-arctic py-24 md:py-36">
        <div className="frame">
          <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
            <h2 className="text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.04]">
              A young group with interests in nine sectors, built on one idea: Sri Lanka should trade with the world on its own terms.
            </h2>
            <div className="grid gap-6 text-lg leading-relaxed text-slate lg:pt-3">
              <p>{site.intro[0]}</p>
              <p>{site.intro[2]}</p>
              <TextLink to="/about" className="text-teal">Read our story</TextLink>
            </div>
          </div>

          <div className="mt-20 grid gap-x-16 gap-y-12 md:mt-28 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <Photo id="about-story" alt="Business partners in a meeting" ratio="aspect-[4/5]" caption="Partnership in practice" className="text-slate" tone="light" />
            <div className="grid gap-12">
              <blockquote className="border-l-2 border-teal pl-8">
                <p className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.2] tracking-[-0.02em]">&ldquo;{site.vision}&rdquo;</p>
                <footer className="mt-5"><Caption className="text-slate">Our vision</Caption></footer>
              </blockquote>
              <div className="border-t border-ink/15 pt-8">
                <h3 className="text-2xl">Our mission</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate">{site.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three featured businesses */}
      <section className="dark bg-night py-24 text-arctic md:py-36">
        <div className="frame">
          <SectionHeading dark title="Where Sri Lanka meets the world." lead="Three of the businesses in the group, from the island's gemstones and seafood to the international beauty brands we bring home." />
          <div className="mt-20 grid gap-24 md:mt-28 md:gap-36">
            {featured.map((d, i) => <Feature key={d.slug} d={d} flip={i % 2 === 1} />)}
          </div>
          <div className="mt-24 border-t border-line pt-10 md:mt-32">
            <p className="max-w-5xl text-xl leading-relaxed text-mist md:text-2xl">
              Also in the group:{' '}
              {divisions.filter((d) => !featured.includes(d)).map((d, i, arr) => (
                <span key={d.slug}>
                  <Link to={`/businesses/${d.slug}`} className="text-arctic underline decoration-arctic/30 underline-offset-[0.25em] hover:text-tide hover:decoration-tide">{d.short}</Link>
                  {i < arr.length - 2 ? ', ' : i === arr.length - 2 ? ' and ' : '.'}
                </span>
              ))}
            </p>
            <Button to="/businesses" variant="outline" className="mt-10">See all nine businesses</Button>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="dark relative overflow-hidden bg-deep py-24 text-arctic md:py-36">
        <div className="frame">
          <SectionHeading dark title="Bring your brand to Sri Lanka." lead="We work with international brands and manufacturers as dealer, distributor and representative, and with buyers looking for Sri Lankan products.">
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/partnerships#enquire" variant="light">Start a partnership enquiry</Button>
            </div>
          </SectionHeading>
          <div className="mt-20">
            <Steps dark items={partnerStations} />
          </div>
        </div>
      </section>

      {/* News */}
      <section className="bg-arctic py-24 md:py-32">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">News and insights</h2>
            <TextLink to="/news" className="text-teal">All news</TextLink>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {latest.map((n) => (
              <li key={n.slug}>
                <Link to={`/news/${n.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <Img id={n.image} tone="light" className="aspect-[16/10] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Caption className="text-teal">{n.category}</Caption>
                    <Caption className="text-slate">{formatDate(n.date)}</Caption>
                    {n.placeholder && <PlaceholderTag />}
                  </div>
                  <h3 className="mt-3 text-2xl leading-snug group-hover:text-teal">{n.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section className="bg-paper">
        <div className="frame grid items-center gap-x-16 gap-y-10 py-20 md:py-24 lg:grid-cols-[1fr_1.1fr]">
          <Photo id="careers-hero" alt="Team working together" ratio="aspect-[3/2]" tone="light" />
          <div className="max-w-xl">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.04]">Grow with a growing group.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              Nine sectors means room to learn, move between industries and take on real responsibility early.
            </p>
            <TextLink to="/careers" className="mt-8 text-teal">See careers at Space Holdings</TextLink>
          </div>
        </div>
      </section>
    </>
  )
}
