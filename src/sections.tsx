import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal } from './components'
import { about, journey, journeyVisuals, testimonials, letter, site } from './data/content'

export function AboutHome() {
  return (
    <section className="wrap about-grid">
      <Reveal className="polaroid-wrap"><div className="polaroid"><div className="polaroid-img"><img src="/about me image.jpeg" alt="Hariharan" loading="lazy" /></div><p className="script cap">that's me :)</p></div></Reveal>
      <div>
        <Reveal><Eyebrow>ABOUT ME</Eyebrow></Reveal>
        <Reveal delay={0.05}><h2 className="big left">a little about myself</h2></Reveal>
        {about.paragraphs.slice(0, 2).map((p, i) => <Reveal key={i} delay={0.08 * (i + 1)}><p className="body">{p}</p></Reveal>)}
        <Reveal><p className="sign script-blue">Hariharan.</p><Link className="btn dark" to="/about">More about me →</Link></Reveal>
      </div>
    </section>
  )
}

// Pinned section: vertical scroll drives the horizontal timeline and the green progress line
export function Journey({ className = '' }: { className?: string }) {
  const outer = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), stick = useRef<HTMLDivElement>(null)
  const [dx, setDx] = useState(0), [h, setH] = useState<number | undefined>()
  useLayoutEffect(() => {
    let disposed = false
    const measure = () => {
      if (disposed) return
      const nextDx = Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth + 24)
      const nextHeight = nextDx + (stick.current?.offsetHeight ?? 700) + 120
      setDx(previous => previous === nextDx ? previous : nextDx)
      setH(previous => previous === nextHeight ? previous : nextHeight)
    }
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    if (track.current) observer?.observe(track.current)
    if (stick.current) observer?.observe(stick.current)
    outer.current?.addEventListener('load', measure, true)
    window.addEventListener('resize', measure)
    measure()
    const delayedMeasure = window.setTimeout(measure, 600)
    document.fonts?.ready.then(measure)
    return () => {
      disposed = true
      observer?.disconnect()
      outer.current?.removeEventListener('load', measure, true)
      window.removeEventListener('resize', measure)
      window.clearTimeout(delayedMeasure)
    }
  }, [])
  const { scrollYProgress: p } = useScroll({ target: outer, offset: ['start 0.2', 'end end'] })
  const x = useTransform(p, [0, 1], [0, -dx])
  return (
    <section className={`journey ${className}`}>
      <Reveal className="center wrap-pad"><Eyebrow>EXPERIENCE</Eyebrow><h2 className="big compact-section-title">the journey so far</h2><p className="sub">From first campaigns to managing Meta Ads end to end, and counting.</p></Reveal>
      <div ref={outer} style={{ height: h }}>
        <div ref={stick} className="j-stick" role="region" aria-label="Experience timeline">
          <motion.div ref={track} className="j-track" style={{ x }}>
            <div className="j-line"><motion.i style={{ scaleX: p }} /></div>
            {journey.map((j, i) => {
              const visuals = journeyVisuals[j.title]
              return (
              <div className="j-item" key={j.title}>
                <span className={`date ${j.current ? 'now' : ''}`}>{j.when.replace('Present', '')}{j.current && <b>Present</b>}</span>
                <i className={`j-dot ${i === 0 ? 'on' : ''}`} />
                <div className={`j-card ${visuals?.images.length === 3 ? 'has-visual' : 'text-only'}`}>
                  {i < 3 && visuals?.images.length === 3 && <div className="journey-visual-area" aria-hidden="true"><div className="fan">{visuals.images.map(image => <span key={image.src}><img src={image.src} alt="" className="fan-image" loading="lazy" /></span>)}</div></div>}
                  <div className="j-card-content">
                    <div className="j-head"><img className="mark journey-avatar" src="/avatar.png" alt="Hariharan" loading="lazy"/><div><h4>{j.title}</h4><p>{j.sub}</p></div></div>
                    <ul>{j.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                  </div>
                </div>
              </div> )})}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="wrap recommendations">
      <Reveal className="center"><Eyebrow>RECOMMENDATIONS</Eyebrow><h2 className="big compact-section-title">what people say about me</h2><p className="sub">Sample review copy awaiting approval; these are not verified client statements.</p></Reveal>
      <div className="t-grid">{testimonials.map((t, i) => (
        <Reveal key={i} delay={i * 0.1} className="t-card">
          <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden><path d="M0 40V22C0 9 7 2 20 0v8c-6 1-9 5-9 10h9v22zM26 40V22c0-13 7-20 20-22v8c-6 1-9 5-9 10h9v22z" fill="#1a7fe8" /></svg>
          <p>{t.quote}</p>
          <div className="t-by"><img src={t.logo} alt={`${t.name} logo`} loading="lazy" /><div><b>{t.name}</b></div></div>
        </Reveal>))}</div>
    </section>
  )
}

export function Connect() {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.location.href = `mailto:${site.email}` } }

  const ctaItems = [
    { href: site.linkedin, label: 'LinkedIn' },
    { href: site.whatsapp, label: 'WhatsApp' },
  ]

  return (
    <section className="wrap connect-section">
      <motion.div className="connect" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div className="letter" initial={{ rotate: -6, opacity: 0, y: 40 }} whileInView={{ rotate: -1.6, opacity: 1, y: 0 }} whileHover={{ rotate: 0, scale: 1.015 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          {letter.map((l, i) => (
            <motion.p key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: i * 0.08 + 0.1 }}>
              {l}
            </motion.p>
          ))}
          <span className="sticker" aria-hidden><i>H</i><i>a</i><i>v</i><i>e</i> a<br />nice day</span>
        </motion.div>
        <div className="c-side"><span className="hi" aria-hidden>hi</span><p className="note-ann" aria-hidden>← A letter for you.</p></div>
        <motion.h3 className="c-h" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, delay: 0.15 }}>Let's connect</motion.h3>
        <motion.div className="c-btns" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: 0.25 }}>
          {ctaItems.map((item, index) => (
            <a key={item.label} className="btn dark sm" href={item.href} target="_blank" rel="noreferrer" style={{ transitionDelay: `${index * 80}ms` }}>{item.label}</a>
          ))}
          <button className="btn dark sm" onClick={copy}>{copied ? 'Copied!' : 'Copy My Email'}</button>
        </motion.div>
        <motion.p className="c-p" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, delay: 0.35 }}>
          <span>If you'd like to grow your business,</span>
          <span>feel free to book a call</span>
        </motion.p>
        <motion.a className="btn dark sm" href={site.whatsapp} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: 0.45 }}>Book Via WhatsApp</motion.a>
        <span className="yay" aria-hidden>Yay!</span>
      </motion.div>
    </section>
  )
}
