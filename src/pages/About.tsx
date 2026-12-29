import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Sky, Eyebrow, Reveal, RiseText } from '../components'
import { about, statement, tools, education, skillPills, why, journey, journeyVisuals } from '../data/content'

const aboutImages = {
  viralInsights: '/THE ONE THAT BROKE OUT - image.jpeg',
  reels: '/not-a-one-off 1 .jpeg',
  reachInsights: '/not-a-one-off 2.png',
  cityCarousel: '/not-a-one-off 3.png',
  courseCertificate: '/Digital Marketing & Business Analytics-certificate.JPEG',
  certificates: education.certs.map(() => null as string | null),
}
const journeyCertificates = [
  { title: 'Introduction to Generative AI', src: '/googlecloud certoficate.png' },
  { title: 'Foundations of Digital Marketing and E-commerce', src: '/googlecloud-dm certificate.png' },
  { title: 'Digital Marketing', src: '/Adobe certificate.png' },
]
const aboutJourney = [journey[0], journey[1], journey[3], journey[2]]
const certificateImageByTitle: Record<string, string> = {
  'Introduction to Generative AI': '/googlecloud certoficate.png',
  'Foundations of Digital Marketing and E-commerce': '/googlecloud-dm certificate.png',
  'Digital Marketing': '/Adobe certificate.png',
  'Content Marketing Principles for Business': '/Content Marketing Principles for Business.png',
}
const toolRows = [
  { direction: 'left', items: ['Meta Ads Manager', 'Meta Business Suite', 'Meta Ads Library', 'Canva', 'Google Trends', 'Semrush', 'Keywords Everywhere'] },
  { direction: 'right', items: ['ChatGPT', 'Gemini', 'Perplexity', 'Google Ads', 'Google Analytics (GA4)', 'Google Tag Manager', 'Google Search Console'] },
] as const

const toolLogos: Record<string, { src: string; alt: string }> = {
  'Meta Ads Manager': { src: '/images/tools/meta.svg', alt: 'Meta logo' },
  'Meta Business Suite': { src: '/images/tools/meta.svg', alt: 'Meta logo' },
  'Meta Ads Library': { src: '/images/tools/meta.svg', alt: 'Meta logo' },
  Canva: { src: '/images/tools/canva.svg', alt: 'Canva logo' },
  'Google Trends': { src: '/images/tools/google.svg', alt: 'Google logo' },
  Semrush: { src: '/images/tools/semrush.svg', alt: 'Semrush logo' },
  'Keywords Everywhere': { src: '/images/tools/keywords-everywhere.png', alt: 'Keywords Everywhere logo' },
  ChatGPT: { src: '/images/tools/chatgpt.svg', alt: 'OpenAI logo' },
  Gemini: { src: '/images/tools/googlegemini.svg', alt: 'Google Gemini logo' },
  Perplexity: { src: '/images/tools/perplexity.svg', alt: 'Perplexity logo' },
  'Google Ads': { src: '/images/tools/googleads.svg', alt: 'Google Ads logo' },
  'Google Analytics (GA4)': { src: '/images/tools/googleanalytics.svg', alt: 'Google Analytics logo' },
  'Google Tag Manager': { src: '/images/tools/googletagmanager.svg', alt: 'Google Tag Manager logo' },
  'Google Search Console': { src: '/images/tools/googlesearchconsole.svg', alt: 'Google Search Console logo' },
}

export default function About() {
  const [activeCertificate, setActiveCertificate] = useState<{ title: string; src: string } | null>(null)
  const certificateOpenerRef = useRef<HTMLButtonElement | null>(null)
  const openCertificate = (certificate: { title: string; src: string }, opener: HTMLButtonElement) => {
    certificateOpenerRef.current = opener
    setActiveCertificate(certificate)
  }
  const closeCertificate = () => setActiveCertificate(null)

  return (
    <main className="about-page">
      <Sky>
        <span className="chip">About Me</span>
        <h1 className="sky-h"><RiseText text="Beyond Campaigns." delay={0.3} /><br /><span className="script"><RiseText text="Focused on Business Growth" delay={0.55} /></span></h1>
        <p className="sky-sub">Performance Marketer | Meta Ads Specialist</p>
      </Sky>

      <section className="wrap about-grid about-intro">
        <Reveal className="polaroid-wrap"><div className="polaroid"><AboutImage src={about.portrait} alt="Hariharan" ratio="4/5" className="polaroid-img" /><p className="script cap">that's me :)</p></div></Reveal>
        <div className="about-copy">
          <Reveal><Eyebrow>A LITTLE ABOUT MYSELF</Eyebrow><h2 className="about-page-title">A Little About Myself</h2></Reveal>
          {about.paragraphs.map((p, i) => <Reveal key={i} delay={i * 0.06}><p className="body">{p}</p></Reveal>)}
          <Reveal><p className="quote">{statement}</p></Reveal>
        </div>
      </section>

      <CareerTimeline onOpenCertificate={openCertificate} />
      <ViralReel />
      <ContentFeed />

      <section className="wrap about-credentials">
        <Reveal className="center"><Eyebrow>CREDENTIALS</Eyebrow><h2 className="big">Education & <em className="script-blue">Certifications</em></h2></Reveal>
        <Reveal className="feature">
          <div className="feature-img"><AboutImage src={aboutImages.courseCertificate} ratio="4/3" /></div>
          <div><span className="tag-pill">EDUCATION</span><h3>Digital Marketing & Business Analytics</h3>
            <p className="f-sub">{education.school}</p><blockquote>{education.text}</blockquote><p className="script-blue f-sig">Six-month course · practical projects</p></div>
        </Reveal>
        <div className="certs">{education.certs.map((c, i) => { const [issuer, ...rest] = c.s.split(' · '); const certificateImage = certificateImageByTitle[c.t]; return (
          <Reveal key={c.t} delay={i * 0.08} className="cert"><div className="cert-img">
            {certificateImage ? <div className="certificate-preview"><img src={certificateImage} alt={`${c.t} certificate`} loading="lazy" /></div> : <AboutImage src={aboutImages.certificates[i]} ratio="4/3" />}
          </div>
            <b>{c.t}</b><span>{issuer} · {rest[0]}</span>{c.t !== 'Content Marketing Principles for Business' && rest[1] && <em className="expired">{rest[1]}</em>}</Reveal>) })}</div>
      </section>

      <section className="wrap about-skills">
        <Reveal className="center"><Eyebrow>TOOLBOX</Eyebrow><h2 className="big">Skills & Tools</h2></Reveal>
        <div className="pills">{skillPills.map(x => <Reveal key={x} className="pill">{x}</Reveal>)}</div>
        <ToolMarquee />
        <p className="note center-note">Google Ads, GA4, Tag Manager and Search Console are foundational knowledge, not client-project delivery.</p>
      </section>

      <section className="wrap about-why">
        <Reveal className="center"><Eyebrow>WHY WORK WITH ME?</Eyebrow><h2 className="big">More Than Running Ads.</h2><p className="sub">Understanding your business comes first.</p></Reveal>
        <div className="why">{why.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 0.08} className="why-i"><h4>{t}</h4><p>{d}</p></Reveal>)}</div>
      </section>
      <CertificateViewer certificate={activeCertificate} onClose={closeCertificate} openerRef={certificateOpenerRef} />
    </main>
  )
}

function ToolMarquee() {
  const foundationalTools = new Set(tools.filter(group => group.group.startsWith('Foundational')).flatMap(group => group.items))

  return <div className="about-tool-marquees" role="group" aria-label="Skills and tools">
    {toolRows.map(({ direction, items }) => <div className={`about-tool-marquee scroll-${direction}`} key={direction} role="group" aria-label={`${direction === 'left' ? 'First' : 'Second'} tools row`}>
      <div className="about-tool-track">
        {[false, true].map(duplicate => <div className="about-tool-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {items.map(name => {
            const logo = toolLogos[name]
            return <div className="about-tool-card" key={`${name}-${duplicate ? 'copy' : 'original'}`}>
              <img src={logo.src} alt={duplicate ? '' : logo.alt} aria-hidden={duplicate || undefined} loading="lazy" />
              <span className="about-tool-copy"><span className="about-tool-name">{name}</span>{foundationalTools.has(name) && <small>Foundational</small>}</span>
            </div>
          })}
        </div>)}
      </div>
    </div>)}
  </div>
}

function AboutImage({ src, ratio, alt = '', className = '' }: { src?: string | null; ratio: string; alt?: string; className?: string }) {
  return <div className={`about-image ${className}`} style={{ aspectRatio: ratio }} aria-hidden={!src}>
    {src && <img src={src} alt={alt} loading="lazy" />}
  </div>
}

function CareerTimeline({ onOpenCertificate }: { onOpenCertificate: (certificate: { title: string; src: string }, opener: HTMLButtonElement) => void }) {
  const ref = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.8'] })
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section ref={ref} className="wrap about-career">
      <Reveal className="center"><Eyebrow>EXPERIENCE</Eyebrow><h2 className="big compact-section-title">The Journey So Far</h2><p className="sub">From first campaigns to managing Meta Ads end to end, and counting.</p></Reveal>
      <div className="career-list">
        <motion.div className="career-line" aria-hidden style={{ scaleY: prefersReducedMotion ? 1 : lineProgress }} />
        {aboutJourney.map((item, index) => (
          <div className={`career-item ${index % 2 === 0 ? 'left' : 'right'}`} key={item.title}>
            <motion.span className="career-node" aria-hidden initial={prefersReducedMotion ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.55 }} transition={{ duration: 0.35, delay: 0.08 }} />
            <motion.div className="career-card-wrap" initial={prefersReducedMotion ? false : { opacity: 0, x: index % 2 === 0 ? -25 : 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <span className={`career-date ${item.current ? 'current' : ''}`}>{item.when}</span>
              <article className="career-card">
                {(journeyVisuals[item.title]?.images.length ?? 0) > 0 && <div className="career-collage">{journeyVisuals[item.title].images.map((image, imageIndex) => {
                  const certificate = item.title === 'Certified & levelling up' ? journeyCertificates[imageIndex] : null
                  return <motion.div className={`career-image ${certificate ? 'certificate-image' : ''}`} key={`${item.title}-${image.src}`} initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : imageIndex * 0.07 }}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                  </motion.div>
                })}</div>}
                <div className="career-heading"><img className="career-avatar" src="/avatar.png" alt="Hariharan" loading="lazy"/><div><h3>{item.title}</h3><p>{item.sub}</p></div></div>
                <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              </article>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

function CertificateViewer({ certificate, onClose, openerRef }: { certificate: { title: string; src: string } | null; onClose: () => void; openerRef: React.RefObject<HTMLButtonElement | null> }) {
  useEffect(() => {
    if (!certificate) return
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      openerRef.current?.focus()
    }
  }, [certificate, onClose, openerRef])

  return <AnimatePresence>{certificate && <motion.div className="certificate-viewer-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
    <motion.div className="certificate-viewer" role="dialog" aria-modal="true" aria-label={`${certificate.title} certificate`} initial={{ opacity: 0, y: 12, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.99 }} transition={{ duration: 0.2 }}>
      <button type="button" className="certificate-viewer-close" onClick={onClose} aria-label="Close certificate viewer" autoFocus>×</button>
      <img src={certificate.src} alt={`${certificate.title} certificate`} />
    </motion.div>
  </motion.div>}</AnimatePresence>
}

function ViralReel() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 18, reduceMotion ? 0 : -18])
  const stats = [['774K+', 'Views'], ['373K+', 'Viewers'], ['1,064', 'Net Followers'], ['5,768', 'Interactions']]
  return (
    <motion.section ref={ref} className="wrap viral-wrap" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
      <div className="viral-case">
        <div className="viral-copy"><span className="viral-pill">THE ONE THAT BROKE OUT</span><h2>774K Views. One Powerful Content Story.</h2>
          <p>A single content strategy turned attention into measurable results. In just 90 days, the content generated over 774K views, reached 373K+ viewers, gained 1,064 net followers, and drove 5.7K+ interactions — showing how creative content can build real audience engagement.</p>
          <div className="viral-stats">{stats.map(([value, label], i) => <Reveal key={label} delay={i * 0.08} className="viral-stat"><b>{value}</b><span>{label}</span></Reveal>)}</div>
        </div>
        <motion.div className="viral-image" style={{ y }} initial={{ opacity: 0, rotate: 0 }} whileInView={{ opacity: 1, rotate: 2.5 }} viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
          <AboutImage src={aboutImages.viralInsights} ratio="9/16" />
        </motion.div>
      </div>
    </motion.section>
  )
}

function ContentFeed() {
  const reels = [['3.9M', 'Views'], ['1.3M', 'Reach'], ['44.3K', 'Link Clicks']]
  return (
    <section className="wrap content-feed">
      <Reveal className="center"><Eyebrow>NOT A ONE-OFF</Eyebrow><h2 className="big feature-heading">A Feed That Keeps <em className="script-blue">Hitting</em></h2>
        <p className="sub">It wasn't just one viral moment. Across multiple campaigns, consistent creative strategies and performance-driven execution delivered millions of views, meaningful engagement, and measurable audience growth.</p></Reveal>
      <div className="feed-gallery">
        <Reveal className="feed-column feed-reels"><AboutImage src={aboutImages.reels} ratio="4/3" />
          <div className="reel-stats">{reels.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}</div>
        </Reveal>
        <Reveal className="feed-column"><AboutImage src={aboutImages.reachInsights} ratio="4/5" /></Reveal>
        <Reveal className="feed-column"><AboutImage src={aboutImages.cityCarousel} ratio="4/5" /></Reveal>
      </div>
      <Reveal className="feed-caption"><span className="instagram-link-placeholder" aria-disabled="true">Follow on Instagram <span aria-hidden>↗</span></span></Reveal>
    </section>
  )
}
