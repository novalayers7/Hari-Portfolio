import { useEffect, useRef, useState, type KeyboardEvent, type RefObject, type TouchEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sky, Eyebrow, Reveal, RiseText } from '../components'
import { projects, measurementNote, type Project } from '../data/content'

const filters = ['All work', 'Lead generation', 'WhatsApp', 'Awareness']
const focusable = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
const testimonialVideos: { id: number; title: string; src: string | null; poster: string | null }[] = [
  { id: 1, title: 'Testimonial 01', src: null, poster: null },
  { id: 2, title: 'Testimonial 02', src: null, poster: null },
  { id: 3, title: 'Testimonial 03', src: null, poster: null },
  { id: 4, title: 'Testimonial 04', src: null, poster: null },
  { id: 5, title: 'Testimonial 05', src: null, poster: null },
  { id: 6, title: 'Testimonial 06', src: null, poster: null },
]

function TestimonialVideoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const drag = useRef<{ x: number; scroll: number } | null>(null)
  const [active, setActive] = useState<(typeof testimonialVideos)[number] | null>(null)
  const [canPrevious, setCanPrevious] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const syncEdges = () => {
    const track = trackRef.current
    if (!track) return
    setCanPrevious(track.scrollLeft > 2)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 2)
  }
  const scroll = (direction: number) => {
    const track = trackRef.current
    const card = track?.querySelector<HTMLElement>('.testimonial-video-card')
    if (track && card) track.scrollBy({ left: direction * (card.offsetWidth + 22), behavior: 'smooth' })
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    syncEdges()
    const observer = new ResizeObserver(syncEdges)
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active?.src) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: globalThis.KeyboardEvent) => { if (event.key === 'Escape') setActive(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0 }
    }
  }, [active])

  const beginDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || (event.target as HTMLElement).closest('button')) return
    const track = trackRef.current
    if (!track) return
    drag.current = { x: event.clientX, scroll: track.scrollLeft }
    track.setPointerCapture(event.pointerId)
  }
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current || !trackRef.current) return
    trackRef.current.scrollLeft = drag.current.scroll - (event.clientX - drag.current.x)
  }
  const endDrag = () => { drag.current = null }

  return <>
    <div className="testimonial-carousel-controls">
      <button type="button" className="testimonial-carousel-arrow" onClick={() => scroll(-1)} disabled={!canPrevious} aria-label="Scroll testimonials left">&#8592;</button>
      <button type="button" className="testimonial-carousel-arrow" onClick={() => scroll(1)} disabled={!canNext} aria-label="Scroll testimonials right">&#8594;</button>
    </div>
    <div ref={trackRef} className="testimonial-video-track" tabIndex={0} role="region" aria-label="Client testimonial videos" onScroll={syncEdges}
      onKeyDown={event => { if (event.key === 'ArrowLeft') { event.preventDefault(); scroll(-1) } else if (event.key === 'ArrowRight') { event.preventDefault(); scroll(1) } }}
      onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      {testimonialVideos.map(video => video.src ? <button type="button" key={video.id} className="testimonial-video-card has-video" onClick={() => setActive(video)} aria-label={`Play ${video.title}`}>
        {video.poster ? <img src={video.poster} alt="" loading="lazy" /> : <video src={video.src} preload="metadata" muted playsInline />}
        <span className="testimonial-play" aria-hidden="true">&#9654;</span>
      </button> : <div key={video.id} className="testimonial-video-card placeholder" aria-label={`${video.title}, video coming soon`}>
        <span className="testimonial-play" aria-hidden="true">&#9654;</span><span className="testimonial-coming">Video Coming Soon</span>
      </div>)}
    </div>
    <AnimatePresence>
      {active?.src && <motion.div className="testimonial-video-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setActive(null) }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="testimonial-video-modal" role="dialog" aria-modal="true" aria-label={active.title} initial={{ opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .99 }}>
          <button type="button" className="testimonial-video-close" onClick={() => setActive(null)} aria-label="Close video">&#215;</button>
          <video ref={videoRef} key={active.src} src={active.src} poster={active.poster ?? undefined} controls autoPlay playsInline preload="metadata" />
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </>
}

function ProjectSlider({ project, onOpen }: { project: Project; onOpen: (opener: HTMLElement) => void }) {
  const slides = project.images ?? [project.image]
  const [index, setIndex] = useState(0)
  const touchStart = useRef<number | null>(null)
  const swiped = useRef(false)
  const move = (delta: number) => setIndex(current => (current + delta + slides.length) % slides.length)
  return <div className="proj-media" onClick={event => { event.stopPropagation(); if (swiped.current) { swiped.current = false; return }; onOpen(event.currentTarget.closest('article') ?? event.currentTarget) }} onTouchStart={(event: TouchEvent) => { touchStart.current = event.touches[0]?.clientX ?? null }} onTouchEnd={(event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientX
    if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 40) { move(end < touchStart.current ? 1 : -1); swiped.current = true }
    touchStart.current = null
  }}>
    <div className="proj-screenshot"><img key={slides[index]} className="proj-main-image" src={slides[index]} alt={`${project.name} campaign image ${index + 1}`} loading="lazy" /></div>
    {slides.length > 1 && <><button type="button" className="proj-slide-arrow prev" aria-label="Previous campaign image" onClick={event => { event.stopPropagation(); move(-1) }}>‹</button><button type="button" className="proj-slide-arrow next" aria-label="Next campaign image" onClick={event => { event.stopPropagation(); move(1) }}>›</button><div className="proj-slide-dots">{slides.map((_, slide) => <button type="button" key={slide} aria-label={`Show image ${slide + 1}`} aria-current={index === slide} onClick={event => { event.stopPropagation(); setIndex(slide) }} />)}</div></>}
  </div>
}

export default function Work() {
  const [f, setF] = useState('All work')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const selected = projects.find(project => project.id === selectedId) ?? null
  const list = projects.filter(p => f === 'All work' || p.tags.includes(f))
  const count = (x: string) => (x === 'All work' ? projects.length : projects.filter(p => p.tags.includes(x)).length)

  useEffect(() => {
    if (!selected) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      openerRef.current?.focus()
    }
  }, [selected])

  const trapFocus = (event: KeyboardEvent<HTMLDivElement>, ref: RefObject<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const items = ref.current?.querySelectorAll<HTMLElement>(focusable)
    if (!items?.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === ref.current)) { event.preventDefault(); first.focus() }
  }

  const openProject = (project: Project, opener: HTMLElement) => {
    openerRef.current = opener
    setSelectedId(project.id)
  }
  const closeProject = () => {
    setSelectedId(null)
  }

  return (
    <>
      <Sky className="work-hero">
        <span className="chip">WORK</span>
        <h1 className="sky-h"><RiseText text="every brand I've" delay={0.3} /><br /><RiseText text="helped" delay={0.5} /> <span className="script"><RiseText text="grow" delay={0.65} /></span></h1>
        <p className="sky-sub">Real campaigns across apparel, retail, jewellery and home services. Open any card for the full case study.</p>
      </Sky>
      <section className="wrap work">
        <div className="filters" role="tablist">{filters.map(x => (
          <button key={x} role="tab" aria-selected={f === x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>{x} <span>{count(x)}</span></button>))}</div>
        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map(p => (
              <motion.article layout key={p.id} className="proj proj-clickable" tabIndex={0} aria-label={`${p.name} project`} onClick={event => openProject(p, event.currentTarget)} onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(p, event.currentTarget) }
              }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                <ProjectSlider project={p} onOpen={opener => openProject(p, opener)} />
                <div className="proj-head"><div><h3>{p.name}</h3><p className="cat">{p.category} · {p.window}</p></div><span className="arrow" aria-hidden>&#8599;</span></div>
                <p className="obj">{p.objective}</p>
                <div className="tags blue">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                <p className="hl2"><b>{p.highlight}</b> {p.highlightLabel}</p>
              </motion.article>))}
          </AnimatePresence>
        </motion.div>
        <p className="note center-note">{measurementNote}</p>
      </section>

      <section className="wrap client-testimonials">
        <Reveal className="center"><Eyebrow>CLIENT TESTIMONIALS</Eyebrow><h2 className="big compact-section-title">client testimonials</h2><p className="sub">Real experiences and feedback from the people I've worked with.</p></Reveal>
        <TestimonialVideoCarousel />
      </section>

      <AnimatePresence>
        {selected && <motion.div className="project-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeProject() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <motion.div ref={dialogRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1} onKeyDown={event => {
            if (event.key === 'Escape') { event.preventDefault(); closeProject() }
            trapFocus(event, dialogRef)
          }} initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.985 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <button className="project-modal-close" aria-label="Close project details" onClick={closeProject}>&#215;</button>
            <header className="project-modal-header">
              <Eyebrow>{selected.category}</Eyebrow>
              <h2 id="project-modal-title">{selected.name}</h2>
              <p className="project-modal-meta">{selected.tags.join(" / ")} <span aria-hidden>|</span> {selected.year} <span aria-hidden>|</span> {selected.window}</p>
              <p className="project-modal-description">{selected.objective}</p>
            </header>

            {(selected.images ?? [selected.image]).map((src, index) => <figure className="project-modal-image" key={src}><img src={src} alt={`${selected.name} campaign image ${index + 1}`} loading="lazy" /></figure>)}

            <section className="project-modal-section">
              <h3>My Contribution</h3>
              <ul>{selected.contributions.map((contribution, index) => <li key={`${selected.id}-contribution-${index}`}>{contribution}</li>)}</ul>
            </section>

            {selected.proofImages.length > 0 && <section className="project-modal-section project-proof-section"><h3>Project Proof</h3><div className="project-proof-gallery">{selected.proofImages.map((src, index) => <div key={src} className="project-proof-thumb"><img src={src} alt={`${selected.name} proof ${index + 1}`} loading="lazy" /></div>)}</div></section>}

            <section className="project-modal-section project-modal-results">
              <h3>Reported campaign results</h3><p>{selected.results}</p><small>Screenshot window: {selected.window}</small>
              {selected.impact && <><h3>Client-reported business impact</h3><p>{selected.impact}</p></>}
              <h3>Context</h3><p>{selected.context}</p>
            </section>

            {selected.externalUrl && <a className="project-external-link" href={selected.externalUrl} target="_blank" rel="noreferrer">Visit project website &#8599;</a>}
          </motion.div>


        </motion.div>}
      </AnimatePresence>
    </>
  )
}


