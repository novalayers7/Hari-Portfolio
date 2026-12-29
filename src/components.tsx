import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform, animate, MotionValue, useReducedMotion } from 'framer-motion'
import { site } from './data/content'

export const Avatar = ({ size = 36 }: { size?: number }) => (
  <img className="avatar" src="/avatar.png" alt="Hariharan avatar" width={size} height={size} style={{ objectFit: 'cover' }} aria-hidden={false} />
)

export function Nav() {
  const [compact, setCompact] = useState(false)
  const [menu, setMenu] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const on = () => setCompact(window.scrollY > 80)
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth <= 600
      setIsMobile(mobile)
      if (!mobile) setMenu(false)
    }
    update(); window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => { setMenu(false); setHoveredLink(null) }, [location.pathname])

  useEffect(() => {
    if (!menu || !isMobile) return
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (navRef.current && !navRef.current.contains(target)) setMenu(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menu, isMobile])

  const open = isMobile ? menu : true

  return (
    <header className="nav-wrap">
      <motion.nav ref={navRef} className={`nav ${open ? 'open' : ''} ${compact ? 'solid' : ''}`} initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} aria-label="Main">
        <Link to="/" className="brand"><Avatar /><b>HARIHARAN</b></Link>
        <div className="links">
          {[['/', 'Home'], ['/about', 'About'], ['/work', 'Work']].map(([to, l]) => (
            <NavLink key={to} to={to} end onClick={() => setMenu(false)}
              onMouseEnter={() => { if (!isMobile) setHoveredLink(to) }}
              onMouseLeave={() => { if (!isMobile) setHoveredLink(null) }}
              onFocus={() => setHoveredLink(to)}
              onBlur={event => { if (!event.relatedTarget || !(event.relatedTarget as HTMLElement).closest('.links a')) setHoveredLink(null) }}
              className={({ isActive }) => (isActive ? 'active' : '')}>
              {({ isActive }) => <><span className="nav-link-label">{l}</span>{(hoveredLink === to || (!hoveredLink && isActive)) && <motion.span layoutId="nav-bubble" className={`nav-bubble ${isActive ? 'active' : ''}`} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }} aria-hidden />}</>}
            </NavLink>
          ))}
        </div>
        <button className="dots" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}><i /><i /><i /></button>
      </motion.nav>
    </header>
  )
}

export function Sky({ children, tall, className = '' }: { children: React.ReactNode; tall?: boolean; className?: string }) {
  return <section className={`sky ${tall ? 'tall' : ''} ${className}`}><div className="hero-bg" aria-hidden /><div className="clouds" aria-hidden /><div className="sky-in">{children}</div></section>
}

export const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`eyebrow ${light ? 'light' : ''}`}><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>{children}</p>
)

export function Reveal({ children, delay = 0, y = 36, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

// Headline whose words rise out of a mask, staggered
export function RiseText({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="mask" key={i} aria-hidden><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span></span>
      ))}
    </span>
  )
}

function Word({ w, p, a, b }: { w: string; p: MotionValue<number>; a: number; b: number }) {
  const o = useTransform(p, [a, b], [0.18, 1])
  const blur = useTransform(p, [a, b], [8, 0])
  const f = useTransform(blur, v => `blur(${v}px)`)
  return <motion.span style={{ opacity: o, filter: f }}>{w}</motion.span>
}
// Scroll-driven word-by-word blur reveal
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = text.split(' ')
  return <h2 ref={ref} className="blur-words">{words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} a={i / words.length} b={Math.min(1, (i + 3) / words.length)} />)}</h2>
}

export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v.toLocaleString('en-IN')}{suffix}</span>
}

const Ic = ({ d }: { d: string }) => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={d} /></svg>
export function Footer() {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.location.href = `mailto:${site.email}` } }
  return (
    <footer className="foot">
      <div className="foot-in">
        <Reveal><h2 className="foot-h">Let’s <em>Grow</em><br />Incredible Work<br />Together.</h2></Reveal>
        <div className="foot-cols">
          <div><span className="lbl">Email</span><a className="mail" href={`mailto:${site.email}`}>{site.email}</a></div>
          <div><span className="lbl">Social</span><div className="soc">
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Ic d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.700V21h-4z" /></a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Ic d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.300 1.200-1.800 1.200-.5.1-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800 0-1.300.7-1.900.9-2.200.2-.3.5-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.100.200.100.800-.1 1.400z" /></a>
            <button onClick={copy} aria-label="Copy email"><Ic d="M3 5h18v14H3zm2 2v.5l7 4.500 7-4.500V7zm14 3-7 4.500L5 10v7h14z" /></button>
          </div>{copied && <small className="lbl">Email copied!</small>}</div>
        </div>
        <div className="foot-bar"><span>© 2026 Hariharan</span><span>Performance Marketer | Meta Ads Specialist</span>
          <button className="top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
      </div>
      <div className="giant" aria-hidden>HARIHARAN</div>
    </footer>
  )
}

export const EmptyShot = ({ ratio = '16/10', label }: { ratio?: string; label?: string }) => (
  <div className="shot" style={{ aspectRatio: ratio }} role="img" aria-label={label ? `${label} screenshot placeholder` : 'Image placeholder'} data-placeholder />
)
