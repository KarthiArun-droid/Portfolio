import { useState } from 'react'
import portrait from './Karthi.jpg'
import { profile, skills, certifications } from './src/content'
import { Brand, Dialog, Icon } from './src/Controls'
import { Showcase, Gallery, CaseStudy } from './src/Showcase'
import './src/App.css'

function About() {
  return (
    <section id="about" className="about section">
      <div className="wrap about-grid">
        <figure>
          <img src={portrait} alt="Karthikeyan A in a grey suit outdoors" width="1134" height="2016" loading="lazy" />
          <figcaption>{profile.location}</figcaption>
        </figure>
        <div className="bio">
          <h2>About <em>me</em></h2>
          <p>I’m Karthikeyan, a full-stack developer and technical analyst based in Tiruppur, India.</p>
          <p>Textiles are a big part of my hometown. With Textile AI, I used computer vision to help inspectors find flaws in fabric and see which defects keep coming back.</p>
          <p>At E3B Tech, I’ve worked on email security and mobile apps for property auctions. I like building both sides of a feature, from the API that handles a bid to the screen a buyer sees.</p>
          <div className="bio-links"><Socials /></div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="wrap section split">
      <h2>My <em>skills</em></h2>
      <dl className="skills">
        {skills.map(([area, description]) => (
          <div key={area} id={area === 'Cloud & security' ? 'cybersecurity' : undefined}>
            <dt>{area}</dt><dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Certificates() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="certifications" className="wrap section split certificates">
      <h2>Certificates</h2>
      <div className="cert-list">
        {certifications.map(c => (
          <button key={c.id} className="certificate" onClick={() => setSelected(c)}>
            <span className="cert-icon"><Icon name="certificate" size={27}/></span>
            <span><strong>{c.name}</strong><small>{c.issuer}</small></span>
            <span className="round"><Icon name="plus" /></span>
          </button>
        ))}
      </div>
      {selected && <Dialog label={selected.name} onDismiss={() => setSelected(null)} className="certificate-view">
        <img src={'/certificates/' + selected.id + '-cert.png'} alt={selected.name + ' from ' + selected.issuer} />
        <div className="pdf"><a className="cta dark" href={'/certificates/' + selected.id + '-cert.pdf'}
          target="_blank" rel="noopener noreferrer">Open certificate PDF</a></div>
      </Dialog>}
    </section>
  )
}

function Socials() {
  return (
    <>
      <a className="underline" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      <a className="underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email-address'))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      setFeedback('Email selected. Use Copy to save it.')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Get in <em>touch</em><span>.</span></h2>
        <div className="email-row">
          <a className="underline" href={'mailto:' + profile.email} id="email-address">{profile.email}</a>
          <button className="round" aria-label="Copy email address" title="Copy email" onClick={copyEmail}>
            <Icon name={feedback === 'Email copied' ? 'done' : 'copy'} size={19} />
          </button>
        </div>
        <p className="feedback" role="status">{feedback}</p>
        <div className="footer-links">
          <Brand /><span>© {new Date().getFullYear()} {profile.name}</span><Socials />
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default function Portfolio() {
  const [selected, setSelected] = useState(null)
  return (
    <div id="top">
      <a className="skip" href="#projects">Skip to work</a>
      <main>
        <Showcase onOpen={setSelected} />
        <Gallery onOpen={setSelected} />
        <About />
        <Skills />
        <Certificates />
      </main>
      <Contact />
      {selected && <CaseStudy key={selected.id} project={selected} onNext={setSelected} onDismiss={() => setSelected(null)} />}
    </div>
  )
}
