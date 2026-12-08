import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { nav, secondaryNav, site } from '@/data/site'
import { divisions } from '@/data/divisions'
import { metaFor } from '@/data/seo'
import { Button, Icon, Logo, PlaceholderTag } from '@/components/ui'

function Header({ onMenu }) {
  return (
    <header className="dark fixed inset-x-0 top-0 z-50 border-b border-line bg-night/95 text-arctic backdrop-blur-md">
      <div className="frame flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link to="/" aria-label="Space Holdings home" className="shrink-0">
          <Logo className="w-[118px] md:w-[136px]" />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative block px-3.5 py-2 text-[15px] font-medium transition-colors ${
                      isActive ? 'text-arctic after:absolute after:inset-x-3.5 after:-bottom-[17px] after:h-0.5 after:bg-teal' : 'text-mist hover:text-arctic'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button to="/contact" className="!min-h-10 !gap-3 !px-4 !py-2 !text-sm" icon="ph:arrow-up-right">
            Contact us
          </Button>
          <button
            onClick={onMenu}
            className="flex min-h-10 items-center gap-2 border border-mist/40 px-3.5 text-sm font-semibold text-arctic transition-colors hover:border-arctic xl:hidden"
            aria-label="Open menu"
          >
            <Icon icon="ph:list" className="size-5" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function MenuOverlay({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const items = [{ to: '/', label: 'Home' }, ...nav, ...secondaryNav]
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night text-arctic"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="frame flex h-16 items-center justify-between border-b border-line md:h-[72px]">
            <Logo className="w-[118px] md:w-[136px]" />
            <button
              onClick={onClose}
              autoFocus
              className="flex min-h-10 items-center gap-2 border border-mist/40 px-3.5 text-sm font-semibold hover:border-arctic"
              aria-label="Close menu"
            >
              <Icon icon="ph:x" className="size-5" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
          <nav aria-label="Menu" className="frame flex-1 py-6">
            <ul className="grid gap-x-12 md:grid-cols-2">
              {items.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-display text-[clamp(1.5rem,4.6vw,2.4rem)] font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-tide' : 'hover:text-tide'
                      }`
                    }
                  >
                    {item.label}
                    <Icon icon="ph:arrow-right" className="size-5 text-mist" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="frame flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-[15px] text-mist">
            <a href={`mailto:${site.contact.email}`} className="hover:text-arctic">{site.contact.email}</a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`} className="hover:text-arctic">{site.contact.phone}</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h2 className="text-base text-arctic">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  const c = site.contact
  const link = 'text-mist transition-colors hover:text-arctic'
  return (
    <footer className="dark bg-night text-arctic">
      <div className="frame grid items-end gap-10 border-b border-line py-20 md:py-28 lg:grid-cols-[1.6fr_1fr]">
        <p className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
          Have a brand, a product or a proposal? Let&rsquo;s talk.
        </p>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Button to="/contact">Contact us</Button>
          <Button href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer" variant="outline" icon="ph:whatsapp-logo">WhatsApp</Button>
        </div>
      </div>
      <div className="frame grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.4fr_1fr_1fr]">
        <div>
          <Logo className="w-[170px]" />
          <p className="mt-6 max-w-xs text-mist">{site.brandLine}</p>
        </div>
        <FooterCol title="Our businesses">
          <ul className="grid gap-2.5 text-[15px]">
            {divisions.map((d) => (
              <li key={d.slug}><Link to={`/businesses/${d.slug}`} className={link}>{d.short}</Link></li>
            ))}
          </ul>
        </FooterCol>
        <FooterCol title="Company">
          <ul className="grid gap-2.5 text-[15px]">
            {[...nav.filter((n) => n.to !== '/businesses'), ...secondaryNav].map((n) => (
              <li key={n.to}><Link to={n.to} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </FooterCol>
        <FooterCol title="Head office">
          <address className="not-italic text-[15px] leading-relaxed text-mist">
            {c.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <div className="mt-4 grid gap-1.5 text-[15px]">
            <a href={`tel:${c.phone.replace(/\s/g, '')}`} className={link}>{c.phone}</a>
            <a href={`mailto:${c.email}`} className={link}>{c.email}</a>
          </div>
          {c.placeholder && <PlaceholderTag className="mt-4" />}
          <ul className="mt-6 flex gap-4">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className={link}><Icon icon={s.icon} className="size-6" /></a>
              </li>
            ))}
          </ul>
        </FooterCol>
      </div>
      <div className="frame flex flex-wrap items-center justify-between gap-4 border-t border-line py-7 text-sm text-mist">
        <p>&copy; {year} {site.legalName}. Established {site.founded}, {site.hq}.</p>
        <div className="flex gap-6">
          <Link to="/resources#privacy" className="hover:text-arctic">Privacy</Link>
          <Link to="/resources#terms" className="hover:text-arctic">Terms</Link>
        </div>
      </div>
    </footer>
  )
}

function WhatsApp() {
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-12 place-items-center bg-teal text-white transition-colors hover:bg-deep md:right-6 md:bottom-6"
    >
      <Icon icon="ph:whatsapp-logo" className="size-6" />
    </a>
  )
}

// Keeps <head> in step with the page: title, description, canonical, robots and share tags.
function setTag(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (value == null) return el?.remove()
  if (!el) {
    const [, tag, key, name] = selector.match(/^(\w+)\[(\w+)="([^"]+)"\]$/)
    el = document.createElement(tag)
    el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}
function useHeadMeta(pathname) {
  useEffect(() => {
    const m = metaFor(pathname)
    document.title = m.title
    setTag('meta[name="description"]', 'content', m.description)
    setTag('meta[name="robots"]', 'content', m.noindex ? 'noindex, follow' : null)
    setTag('link[rel="canonical"]', 'href', m.noindex ? null : m.url)
    setTag('meta[property="og:type"]', 'content', m.type)
    setTag('meta[property="og:url"]', 'content', m.url)
    setTag('meta[property="og:title"]', 'content', m.title)
    setTag('meta[property="og:description"]', 'content', m.description)
    setTag('meta[property="og:image"]', 'content', m.image)
    setTag('meta[name="twitter:title"]', 'content', m.title)
    setTag('meta[name="twitter:description"]', 'content', m.description)
    setTag('meta[name="twitter:image"]', 'content', m.image)
  }, [pathname])
}

export default function Layout() {
  const [menu, setMenu] = useState(false)
  const { pathname, hash } = useLocation()
  const outlet = useOutlet()
  useHeadMeta(pathname)

  // After the outgoing page has faded, start the new one at the top (or at its #anchor).
  const onSwap = () => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }
  // Pages load on demand, so wait (up to ~2s) for the #anchor target to exist before scrolling to it.
  useEffect(() => {
    if (!hash) return
    let tries = 0
    let t
    const go = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 40) t = setTimeout(go, 50)
    }
    t = setTimeout(go, 80)
    return () => clearTimeout(t)
  }, [hash, pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-arctic focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header onMenu={() => setMenu(true)} />
      <MenuOverlay open={menu} onClose={() => setMenu(false)} />
      <AnimatePresence mode="wait" onExitComplete={onSwap}>
        <motion.main
          id="main"
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <Suspense fallback={<div className="min-h-[100svh] bg-night" />}>{outlet}</Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsApp />
    </>
  )
}
