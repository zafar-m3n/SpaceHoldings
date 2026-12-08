import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { site, topics as topicLabels } from '@/data/site'
import { divisions } from '@/data/divisions'
import { Button, Headline, Icon, Img, Photo, TextLink, ease } from '@/components/ui'

/** Opening of an inner page: headline, lead and an optional wide photograph. */
export function PageHero({ lines, lead, photo, photoAlt = '', caption, tone = 'light', children }) {
  const dark = tone === 'dark'
  return (
    <section className={dark ? 'dark bg-night text-arctic' : 'bg-arctic text-ink'}>
      <div className="frame pt-32 pb-14 md:pt-44 md:pb-20">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.5fr_1fr]">
          <Headline lines={lines} className="text-[clamp(2.7rem,6.6vw,5.75rem)] leading-[0.96]" />
          {lead && <p className={`max-w-xl text-lg leading-relaxed md:text-xl ${dark ? 'text-mist' : 'text-slate'}`}>{lead}</p>}
        </div>
        {children}
      </div>
      {photo && (
        <div className="frame pb-16 md:pb-24">
          <Photo id={photo} alt={photoAlt} ratio="aspect-[16/9] md:aspect-[21/9]" caption={caption} eager tone={dark ? 'dark' : 'light'} className={dark ? 'text-mist' : 'text-slate'} />
        </div>
      )}
    </section>
  )
}

/** Two-column section heading: title on the left, lead on the right. */
export function SectionHeading({ title, lead, dark = false, className = '', children }) {
  return (
    <div className={`grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.3fr_1fr] ${className}`}>
      <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">{title}</h2>
      <div>
        {lead && <p className={`max-w-xl text-lg leading-relaxed ${dark ? 'text-mist' : 'text-slate'}`}>{lead}</p>}
        {children}
      </div>
    </div>
  )
}

/** One sector told as an editorial spread. */
export function Feature({ d, flip = false }) {
  return (
    <article className="grid items-center gap-x-16 gap-y-8 md:grid-cols-2">
      <Photo
        id={d.image}
        alt={d.short}
        ratio="aspect-[4/5]"
        caption={d.focus.slice(0, 3).join(' · ')}
        className={`text-mist ${flip ? 'md:order-2' : ''}`}
      />
      <div className={`max-w-xl ${flip ? 'md:justify-self-end' : ''}`}>
        <h3 className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.03]">{d.name}</h3>
        <p className="mt-6 text-xl leading-relaxed text-arctic/90">{d.intro}</p>
        <p className="mt-4 leading-relaxed text-mist">{d.summary}</p>
        <TextLink to={`/businesses/${d.slug}`} className="mt-8 text-tide">Explore {d.short}</TextLink>
      </div>
    </article>
  )
}

/** Index of all nine businesses. On pointer devices a photo follows the cursor. */
export function SectorIndex({ dark = false }) {
  const [active, setActive] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 30 })
  const sy = useSpring(y, { stiffness: 260, damping: 30 })
  const line = dark ? 'border-line' : 'border-ink/15'

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - r.left)
        y.set(e.clientY - r.top)
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className={`border-t ${line}`}>
        {divisions.map((d, i) => (
          <li key={d.slug} className={`border-b ${line}`}>
            <Link
              to={`/businesses/${d.slug}`}
              onPointerEnter={() => setActive(i)}
              className="group grid items-center gap-x-10 gap-y-2 py-6 md:grid-cols-[1.2fr_1fr_auto] md:py-8"
            >
              <span className="flex min-w-0 items-center gap-5">
                <Img id={d.image} tag={false} tone={dark ? 'dark' : 'light'} className="size-16 shrink-0 md:hidden" />
                <span className={`min-w-0 hyphens-auto break-words font-display text-[clamp(1.3rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight transition-colors ${dark ? 'group-hover:text-tide' : 'group-hover:text-teal'}`}>
                  {d.name}
                </span>
              </span>
              <span className={`text-[15px] leading-relaxed ${dark ? 'text-mist' : 'text-slate'}`}>{d.summary}</span>
              <Icon icon="ph:arrow-up-right" className="hidden size-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block" />
            </Link>
          </li>
        ))}
      </ul>
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden [@media(hover:hover)]:lg:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease }}
              className="absolute -top-36 left-10 w-56 overflow-hidden shadow-2xl"
            >
              <Img id={divisions[active].image} tag={false} className="aspect-[4/5] w-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

/** Numbered steps along one rule. */
export function Steps({ items, dark = false }) {
  return (
    <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
      {items.map((s, i) => (
        <li key={s.title} className={`border-t pt-6 ${dark ? 'border-foam/40' : 'border-ink/25'}`}>
          <span className={`font-display text-sm font-semibold ${dark ? 'text-foam' : 'text-teal'}`}>Step {i + 1}</span>
          <h3 className="mt-3 text-2xl">{s.title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? 'text-foam' : 'text-slate'}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function Accordion({ items, dark = false }) {
  const [open, setOpen] = useState(0)
  const base = useId()
  const line = dark ? 'border-line' : 'border-ink/15'
  return (
    <ul className={`border-t ${line}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <li key={i} className={`border-b ${line}`}>
            <h3>
              <button
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg md:text-xl"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {item.title}
                <Icon icon={isOpen ? 'ph:minus' : 'ph:plus'} className={`size-5 shrink-0 ${dark ? 'text-tide' : 'text-teal'}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${i}`}
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="overflow-hidden"
                >
                  <div className={`max-w-3xl pb-7 leading-relaxed ${dark ? 'text-mist' : 'text-slate'}`}>{item.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

const field =
  'w-full border-0 border-b border-ink/35 bg-transparent px-0 py-3 text-[16px] text-ink outline-none transition-colors placeholder:text-slate/70 focus:border-teal focus-visible:outline-none'
const label = 'text-sm font-semibold text-ink'

/**
 * Enquiry form. The topic comes first so the enquiry reaches the right team.
 * Posts to Web3Forms when VITE_WEB3FORMS_KEY is set; otherwise runs in demo mode.
 */
export function EnquiryForm({ subject = 'Website enquiry', topics = Object.values(topicLabels), defaultTopic = '', defaultDivision = '', showDivision = true, extraFields = null, submitLabel = 'Send enquiry', messageLabel = 'Message' }) {
  const [state, setState] = useState('idle') // idle | sending | done | error
  const id = useId()

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState('sending')
    try {
      if (site.web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: site.web3formsKey, subject: `[Space Holdings] ${subject}`, from_name: 'Space Holdings website', ...data }),
        })
        const json = await res.json()
        if (!json.success) throw new Error(json.message)
      } else {
        await new Promise((r) => setTimeout(r, 700))
        console.info('[demo mode] Form not sent. Set VITE_WEB3FORMS_KEY to deliver enquiries.', data)
      }
      setState('done')
      form.reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="bg-white p-8 text-ink shadow-[0_30px_80px_-50px_rgba(17,17,17,.5)] md:p-12" role="status">
        <span className="grid size-12 place-items-center bg-teal text-white"><Icon icon="ph:check" className="size-6" /></span>
        <h3 className="mt-6 text-3xl">Thank you. We have your message.</h3>
        <p className="mt-3 text-slate">The right team will reply by email, usually within two working days.</p>
        <button onClick={() => setState('idle')} className="mt-8 font-semibold text-teal underline">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-8 bg-white p-6 text-ink shadow-[0_30px_80px_-50px_rgba(17,17,17,.5)] sm:grid-cols-2 md:p-10">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      {topics && (
        <fieldset className="sm:col-span-2">
          <legend className={label}>What is your enquiry about? *</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {topics.map((t, i) => (
              <label key={t} className="cursor-pointer">
                <input type="radio" name="topic" value={t} required defaultChecked={t === defaultTopic} className="peer sr-only" id={`${id}-t${i}`} />
                <span className="inline-block border border-ink/25 px-3.5 py-2 text-[15px] transition-colors peer-checked:border-teal peer-checked:bg-teal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal hover:border-ink">
                  {t}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="grid gap-1">
        <span className={label}>Full name *</span>
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1">
        <span className={label}>Company</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="grid gap-1">
        <span className={label}>Email *</span>
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <label className="grid gap-1">
        <span className={label}>Phone or WhatsApp</span>
        <input type="tel" name="phone" autoComplete="tel" className={field} placeholder="+94" />
      </label>
      {showDivision && (
        <label className="grid gap-1 sm:col-span-2">
          <span className={label}>Business</span>
          <select name="business" defaultValue={defaultDivision} className={`${field} cursor-pointer`}>
            <option value="">General, or not sure yet</option>
            {divisions.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
          </select>
        </label>
      )}
      {extraFields}
      <label className="grid gap-1 sm:col-span-2">
        <span className={label}>{messageLabel} *</span>
        <textarea required name="message" rows={4} className={`${field} resize-y`} />
      </label>
      <label htmlFor={`${id}-consent`} className="flex items-start gap-3 text-[15px] text-slate sm:col-span-2">
        <input id={`${id}-consent`} required type="checkbox" name="consent" value="yes" className="mt-1 size-4 accent-teal" />
        <span>
          Space Holdings may use these details to reply to this enquiry. Read the{' '}
          <Link to="/resources#privacy" className="text-teal underline">privacy policy</Link>.
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <Button type="submit" disabled={state === 'sending'} icon="ph:paper-plane-tilt">
          {state === 'sending' ? 'Sending…' : submitLabel}
        </Button>
        {state === 'error' && (
          <p className="text-[15px] text-red-700" role="alert">
            That did not send. Email us at <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
        )}
      </div>
    </form>
  )
}

/** Closing call to action on a deep-teal field. */
export function CtaBand({ title = 'Bring your brand to Sri Lanka.', text = 'Tell us about your products and the market you want to reach. Our partnerships team will take it from there.', primary = { to: '/partnerships#enquire', label: 'Start a partnership enquiry' }, secondary = { to: '/contact', label: 'Contact us' } }) {
  return (
    <section className="dark relative overflow-hidden bg-deep text-arctic">
      <div className="frame relative grid items-end gap-10 py-20 md:py-28 lg:grid-cols-[1.5fr_1fr]">
        <h2 className="max-w-3xl text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.02]">{title}</h2>
        <div>
          <p className="text-lg leading-relaxed text-foam">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={primary.to} variant="light">{primary.label}</Button>
            {secondary && <Button to={secondary.to} variant="outline" icon={null}>{secondary.label}</Button>}
          </div>
        </div>
      </div>
    </section>
  )
}
