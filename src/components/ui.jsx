import { Icon as IconifyIcon, addCollection } from '@iconify/react/offline'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import iconSubset from '@/data/icons.json'
import { site } from '@/data/site'
import { imageBrief } from '@/data/images'

addCollection(iconSubset)

export const ease = [0.22, 1, 0.36, 1]

export function Icon({ icon, className = '', ...rest }) {
  return <IconifyIcon icon={icon} className={className} aria-hidden="true" {...rest} />
}

/** The chevron "A" from the logo. */
export function Chevron({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 100 70" className={className} aria-hidden="true" {...rest}>
      <polygon points="0,70 50,0 100,70 76,70 50,33 24,70" fill="currentColor" />
    </svg>
  )
}

export function Logo({ tone = 'light', className = '' }) {
  return (
    <img
      src={tone === 'light' ? '/brand/logo-light.png' : '/brand/logo-dark.png'}
      alt="Space Holdings"
      width="1200"
      height="261"
      className={`h-auto ${className}`}
    />
  )
}

/** Archivo caps for captions and credits. */
export function Caption({ as: Tag = 'span', className = '', children, ...rest }) {
  return <Tag className={`caption ${className}`} {...rest}>{children}</Tag>
}

// Photos dropped into src/assets/images/<id>.webp (or .jpg/.png/.avif) are picked up automatically.
const files = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' })
const photos = {}
for (const [path, url] of Object.entries(files)) photos[path.split('/').pop().replace(/\.\w+$/, '')] = url

/** Photo slot. Until the photo exists it renders a quiet branded placeholder that names its brief id. */
export function Img({ id, alt = '', className = '', eager = false, tag = true, tone = 'dark' }) {
  const src = photos[id]
  if (src) {
    return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`object-cover ${className}`} />
  }
  const brief = imageBrief[id]
  const dark = tone === 'dark'
  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`relative overflow-hidden ${dark ? 'bg-deep' : 'bg-mist'} ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? 'radial-gradient(90% 70% at 70% 20%, #16656b 0%, #0d4f54 45%, #082f33 100%)'
            : 'radial-gradient(90% 70% at 70% 20%, #e3eaee 0%, #cdd5db 60%, #b9c4cb 100%)',
        }}
      />
      <Chevron className={`absolute right-[7%] bottom-[9%] w-[16%] max-w-32 ${dark ? 'text-white/10' : 'text-ink/[0.07]'}`} />
      {tag && site.showPlaceholderTags && (
        <span
          className={`caption absolute bottom-3 left-3 z-10 px-2 py-1 ${dark ? 'bg-black/50 text-arctic' : 'bg-white/70 text-ink'}`}
          title={brief ? `${brief.subject}\nKeywords: ${brief.keywords.join(', ')}` : undefined}
        >
          Photo · {id}
        </span>
      )}
    </div>
  )
}

/**
 * Editorial photograph that unveils once as it enters view (a clip from the bottom edge
 * plus a gentle settle in scale). Optional caption underneath.
 */
export function Photo({ id, alt = '', ratio = 'aspect-[3/2]', caption, className = '', tone, eager = false }) {
  return (
    <figure className={className}>
      <motion.div
        className={`relative overflow-hidden ${ratio}`}
        initial={{ clipPath: 'inset(12% 0 0 0)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 1.1, ease }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 1.6, ease }}
        >
          <Img id={id} alt={alt} eager={eager} tone={tone} className="h-full w-full" />
        </motion.div>
      </motion.div>
      {caption && <figcaption className="caption mt-3 text-current opacity-80">{caption}</figcaption>}
    </figure>
  )
}

/** Headline whose lines rise into place once, on load. */
export function Headline({ lines, as: Tag = 'h1', className = '', delay = 0.1 }) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.12em] block overflow-hidden pt-[0.04em] pb-[0.16em]">
          <motion.span
            className="block"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease, delay: delay + i * 0.1 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function PlaceholderTag({ className = '' }) {
  if (!site.showPlaceholderTags) return null
  return <span className={`caption inline-block bg-amber-300 px-2 py-0.5 text-ink ${className}`}>Placeholder</span>
}

const btnBase =
  'group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap px-6 py-3 text-[15px] font-semibold transition-colors duration-200 disabled:opacity-60'
const btnVariants = {
  primary: 'bg-teal text-white hover:bg-deep',
  light: 'bg-arctic text-ink hover:bg-mist',
  outline: 'border border-current hover:bg-arctic hover:text-ink hover:border-arctic',
  'outline-dark': 'border border-ink/35 text-ink hover:bg-ink hover:text-arctic hover:border-ink',
}

export function Button({ to, href, children, variant = 'primary', icon = 'ph:arrow-right', className = '', ...rest }) {
  const cls = `${btnBase} ${btnVariants[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {icon && <Icon icon={icon} className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}

/** Underlined text link with an arrow. */
export function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 font-semibold underline decoration-current/30 underline-offset-[0.3em] transition-colors hover:decoration-current ${className}`}>
      {children}
      <Icon icon="ph:arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  )
}

export function formatDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
