import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Sky, Eyebrow, Reveal, RiseText, ScrollWords, CountUp, EmptyShot } from '../components'
import { AboutHome, Journey, Testimonials, Connect } from '../sections'
import { hero, stats, measurementNote, projects, approach, site } from '../data/content'

export default function Home() {
  const featured = projects.slice(0, 3)
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <motion.p className="hey" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>👋 Hey, I'm <b>Hariharan</b></motion.p>
          <h1><RiseText text="Performance" delay={0.4} /><RiseText text="Marketer" delay={0.55} /><span className="script"><RiseText text="& Meta Ads" delay={0.8} /><br /><RiseText text="Specialist" delay={0.95} /></span></h1>
          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>{hero.badge}</motion.p>
          <motion.div className="hero-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}>
            <Link className="btn dark" to="/work">Explore My Work →</Link>
            <a className="btn glass" href={site.whatsapp} target="_blank" rel="noreferrer">Let's Connect</a>
          </motion.div>
        </div>
      </section>

      <section className="wrap what">
        <Eyebrow>What I Do</Eyebrow>
        <div className="what-body"><ScrollWords text={hero.intro} />
          <div className="stats">{stats.map(s => (
            <Reveal key={s.label} className="stat"><div className="num">{s.prefix}<CountUp to={s.n} suffix={s.suffix} /></div><p>{s.label}</p>{s.detail && <small>{s.detail}</small>}</Reveal>))}</div>
          <p className="note">{measurementNote}</p></div>
      </section>

      <section className="wrap selected">
        <Reveal className="center"><Eyebrow>SELECTED WORK</Eyebrow><h2 className="big">Check Out Some of My Work</h2><p className="sub">A few brands I've helped grow, and the thinking behind them.</p></Reveal>
        <div className="stack">
          {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}

        </div>
        <div className="center mt"><Link className="btn dark big-btn" to="/work">See all {projects.length} projects →</Link></div>
      </section>

      <AboutHome />
      <Journey />

      <section className="wrap approach">
        <Reveal className="center"><Eyebrow>MY WORKING APPROACH</Eyebrow><h2 className="big">Research First. Strategy Next. <em className="script-blue">Performance Always.</em></h2></Reveal>
        <div className="steps">{approach.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 4) * 0.07} className="step"><span className="idx blue">{String(i + 1).padStart(2, '0')}</span><h4>{t}</h4><p>{d}</p></Reveal>))}</div>
        <p className="philo">Understand the business. Build the right strategy. Execute with purpose. Improve through data.</p>
      </section>
      <Testimonials />
      <Connect />
    </>
  )
}

function ProjectCard({ project: p, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 96px', 'end 96px'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])
  const dim = useTransform(scrollYProgress, [0, 1], [1, 0.84])
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return <motion.article ref={ref} className="card-sky" style={{ top: 96 + index * 22, scale: reducedMotion ? 1 : scale, opacity: reducedMotion ? 1 : dim }}>
    <div className="glass-panel"><div className="row"><span className="idx">{String(index + 1).padStart(2, '0')}</span><span>{p.window}</span></div><h3>{p.name}</h3><div className="card-rule" /><div className="tags">{[p.category, ...p.tags].map(t => <span key={t}>{t}</span>)}</div><p>{p.objective}</p><div className="row end"><Link className="btn white" to="/work"><span className="ar">→</span>View Case Study</Link><span className="hl"><b>{p.highlight}</b> {p.highlightLabel}</span></div></div>
    <div className="card-shot"><div className="browser-frame"><div className="browser-bar"><i /><i /><i /><span>{p.name}</span></div><div className="home-project-image"><img src={p.image} alt={`${p.name} campaign`} loading="lazy" /></div></div></div>
  </motion.article>
}
