import { useEffect, useRef, useState, type KeyboardEvent, type RefObject, type TouchEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sky, Eyebrow, RiseText } from '../components'
import { projects, measurementNote, type Project } from '../data/content'

const filters = ['All work', 'Lead generation', 'WhatsApp', 'Awareness']
const focusable = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'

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
        <h1 className="sky-h"><RiseText text="Every Brand I've" delay={0.3} /><br /><RiseText text="Helped" delay={0.5} /> <span className="script"><RiseText text="Grow" delay={0.65} /></span></h1>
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


