import { useEffect, useRef, useState } from 'react'
import { projects, profile } from './content'
import { Brand, Dialog, Icon } from './Controls'

const nav = [['projects', 'Work'], ['about', 'About'], ['skills', 'Skills'], ['certifications', 'Certificates']]

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48)
    const detectWide = () => { if (window.innerWidth > 760) setOpen(false) }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', detectWide)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', detectWide)
    }
  }, [])

  const links = nav.map(([id, text]) =>
    <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{text}</a>
  )
  return (
    <header className={'site-header' + (scrolled ? ' solid' : '')}>
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <a className="contact-link" href="#contact"><Icon name="mail" size={17} />Get in touch</a>
        <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open}>
          <Icon name="menu" size={26} />
        </button>
      </div>
      {open && <Dialog label="Navigation" className="mobile-nav" onDismiss={() => setOpen(false)}>
        <nav>{links}<a href="#contact" onClick={() => setOpen(false)}>Contact</a></nav>
      </Dialog>}
    </header>
  )
}

const pad = n => String(n).padStart(2, '0')
const cover = p => '/photos/' + p.id + '.webp'

export function Showcase({ onOpen }) {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const touch = useRef(null)
  const change = by => setIndex(i => (i + by + projects.length) % projects.length)

  function endSwipe(event) {
    const start = touch.current
    touch.current = null
    if (!start || event.changedTouches.length !== 1) return
    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 52 && Math.abs(dx) > 1.5 * Math.abs(dy)) change(dx < 0 ? 1 : -1)
  }

  return (
    <>
      <Header />
      <section className="hero" aria-label="Featured projects" aria-roledescription="carousel"
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={endSwipe}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') change(-1)
          if (event.key === 'ArrowRight') change(1)
        }}>
        <div className="backdrop" aria-hidden="true">
          {projects.map((p, i) => (
            <img key={p.id} src={cover(p)} alt="" className={index === i ? 'active' : ''}
              style={{ objectPosition: p.position + ' center' }} fetchPriority={i === 0 ? 'high' : 'low'} />
          ))}
        </div>
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="kicker">{profile.title}</p>
            <h1>{profile.name}<span>.</span></h1>
            <p className="lead">I build web and mobile apps that spot fabric defects, run live auctions and protect inboxes.</p>
            <a className="cta light" href="#projects"><Icon name="grid" size={18}/>Explore my work</a>
          </div>
          <div className="filmstrip">
            <div className="caption" aria-live="polite" aria-atomic="true">
              <span>{project.company ? project.company + ' project' : 'Featured project'}</span>
              <button onClick={() => onOpen(project)} aria-label={project.company ? 'My role on ' + project.name + ' at ' + project.company : 'View ' + project.name + ' project'}>
                <span key={project.id}>{project.name}</span><Icon name="plus" />
              </button>
            </div>
            <div className="thumbs" role="group" aria-label="Select a featured project">
              {projects.map((p, i) => (
                <button key={p.id} aria-label={'Show ' + p.name} title={p.name}
                  aria-pressed={i === index} onClick={() => setIndex(i)}>
                  <img src={'/photos/' + p.id + '-thumb.webp'} alt="" />
                </button>
              ))}
            </div>
            <div className="slider-controls">
              <div className="count" aria-hidden="true">{pad(index + 1)}
                <i><b style={{width: (index+1) / projects.length * 100 + '%'}} /></i>
                <span>{pad(projects.length)}</span>
              </div>
              <button className="round" aria-label="Previous cover" onClick={() => change(-1)}><Icon name="prev" /></button>
              <button className="round" aria-label="Next cover" onClick={() => change(1)}><Icon name="next" /></button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const filters = ['All', ...new Set(projects.flatMap(p => p.categories))]

export function Gallery({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(p => filter === 'All' || p.categories.includes(filter))
  return (
    <section id="projects" className="wrap gallery section">
      <div className="gallery-head">
        <h2>Selected <em>work</em></h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </div>
      <div className="projects" aria-live="polite">
        {visible.map(p => (
          <button key={p.id} className="project" onClick={() => onOpen(p)}
            aria-label={p.company ? 'Read about my role on ' + p.name + ' at ' + p.company : 'Read about ' + p.name}>
            <span className="print">
              <img src={cover(p)} alt={p.alt} loading="lazy" />
              {p.company && <span className="company-credit">{p.company} project</span>}
            </span>
            <span className="project-title">{p.name}<span className="round"><Icon name="plus" /></span></span>
            <span className="summary">{p.summary}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function CaseStudy({ project, onDismiss, onNext }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <Dialog label={project.name} onDismiss={onDismiss} className="case-study">
      <img className="case-cover" src={cover(project)} alt={project.alt} />
      <div className="case-copy">
        <p className="kicker">{project.company ? project.company + ' project' : project.field}</p>
        <h2>{project.name}</h2>
        <p>{project.context}</p>
        <h3>{project.company ? 'My contribution' : 'What I built'}</h3>
        <ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Tools &amp; technologies</h3>
        <p>{project.stack.join(' · ')}</p>
        <div className="case-links">
          {project.company ?
            <span className="company-note">Source code and demo are private.</span> :
            project.source ?
            <a className="cta dark" href={project.source} target="_blank" rel="noopener noreferrer">View on GitHub</a> :
            <a className="cta dark" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent('About ' + project.name)}>Ask about this project</a>}
          <button className="underline" onClick={() => onNext(next)}>Next project</button>
        </div>
      </div>
    </Dialog>
  )
}
