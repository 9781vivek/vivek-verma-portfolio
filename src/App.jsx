import { resume } from './resume.js'

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function SectionHeading({ number, eyebrow, title }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

export default function App() {
  const initials = resume.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${resume.name}, home`}>
          <span className="wordmark-mark" aria-hidden="true">{initials || 'YN'}</span>
          <span>{resume.name}</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href={`mailto:${resume.email}`}>
          Let’s talk <Arrow diagonal />
        </a>
      </header>

      <main>
        <section className="hero page-wrap" id="home">
          <div className="hero-copy">
            <p className="availability"><span /> {resume.experienceBadge}</p>
            <p className="eyebrow">HELLO, I’M</p>
            <h1>{resume.name}<span className="period">.</span></h1>
            <p className="hero-role">{resume.role}</p>
            <p className="hero-description">{resume.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#services">See how I can help <Arrow /></a>
              <button className="button button-light" onClick={() => window.print()}>
                Print / Save PDF <span aria-hidden="true">↓</span>
              </button>
            </div>
            <div className="hero-meta">
              <span><span className="meta-icon" aria-hidden="true">⌖</span> {resume.location}</span>
              {resume.phone && <a href={`tel:${resume.phone}`} aria-label={`Call ${resume.phoneDisplay || resume.phone}`}>{resume.phoneDisplay || 'Phone'} <Arrow diagonal /></a>}
              {resume.linkedin && <a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>}
              {resume.github && <a href={resume.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>}
            </div>
          </div>

          <div className="hero-art" aria-label={`Colorful abstract portrait card for ${resume.name}`} role="img">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-scribble">✳</div>
            <div className="art-stamp"><span>GOOD<br />WORK<br />AHEAD</span><span className="stamp-star">✳</span></div>
            <div className="art-caption"><span>CREATIVE BY NATURE</span><span>✦</span></div>
            <span className="art-initials">{initials || 'YN'}</span>
          </div>
          <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span aria-hidden="true">↓</span></div>
        </section>

        <section className="intro-band">
          <div className="page-wrap intro-band-inner">
            <span className="intro-spark" aria-hidden="true">✳</span>
            <p>{resume.tagline}</p>
            <span className="intro-spark" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="content-section page-wrap" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Curious mind. Thoughtful work." />
          <div className="about-grid">
            <p className="about-lead">{resume.about}</p>
            <div className="about-details">
              <p>{resume.aboutDetail}</p>
              <div className="skill-groups">
                {resume.skills.map((group) => (
                  <div className="skill-group" key={group.label}>
                    <h3>{group.label}</h3>
                    <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section services-section" id="services">
          <div className="page-wrap">
            <SectionHeading number="02" eyebrow="WHAT I CAN DO" title="From complex problems to working software." />
            <p className="services-lead">From a useful new feature to an integrated business system, I help plan and build software around the way your business actually works.</p>
            <div className="service-grid">
              {resume.services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <span className="service-number">0{index + 1}</span>
                    <span className="service-symbol" aria-hidden="true">{service.symbol}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-deliverables">
                    {service.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>

            <div className="process-panel">
              <div className="process-copy">
                <p className="eyebrow">MY APPROACH</p>
                <h3>Clear steps.<br />Useful outcomes.</h3>
                <p>Good software starts with understanding the problem—not just picking a technology.</p>
                <a className="process-link" href={`mailto:${resume.email}`}>Have an idea? Let’s talk <Arrow diagonal /></a>
              </div>
              <ol className="process-steps">
                {resume.processSteps.map((step, index) => (
                  <li className="process-step" key={step.title}>
                    <span className="process-step-number">0{index + 1}</span>
                    <div><h4>{step.title}</h4><p>{step.description}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <div className="page-wrap">
            <SectionHeading number="03" eyebrow="THE JOURNEY SO FAR" title="Experience" />
            <div className="timeline">
              {resume.experience.map((item, index) => (
                <article className="timeline-item" key={`${item.company}-${item.period}`}>
                  <div className="timeline-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
                  <div className="timeline-main">
                    <div className="timeline-topline">
                        <div><h3>{item.role}</h3><p className="company">{item.company}{item.location && <span className="company-location"> · {item.location}</span>}</p></div>
                      <span className="period-label">{item.period}</span>
                    </div>
                      {item.description && <p className="timeline-description">{item.description}</p>}
                      {item.highlights?.length > 0 && (
                        <ul className="achievement-list">
                          {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                      )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section education-section">
          <div className="page-wrap">
            <SectionHeading number="04" eyebrow="WHAT I’VE LEARNED" title="Education" />
            <div className="education-list">
              {resume.education.map((item) => (
                <article className="education-item" key={`${item.institution}-${item.period}`}>
                  <div><h3>{item.qualification}</h3><p>{item.institution}</p></div>
                  <span className="period-label">{item.period}</span>
                  {item.detail && <p className="education-detail">{item.detail}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section page-wrap" id="expertise">
          <SectionHeading number="05" eyebrow="SELECTED HIGHLIGHTS" title="Expertise in practice." />
          <div className="project-grid">
            {resume.projects.map((project, index) => (
              <article className={`project-card project-card-${index + 1}`} key={project.name}>
                <div className="project-art" aria-hidden="true">
                  <span className="project-art-index">0{index + 1}</span>
                  <span className="project-art-symbol">{project.symbol}</span>
                  <span className="project-art-caption">{project.category}</span>
                </div>
                <div className="project-info">
                  <div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3></div>
                  {project.url && <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><Arrow diagonal /></a>}
                </div>
                <p className="project-description">{project.description}</p>
                <ul className="tag-list">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-wrap contact-inner">
            <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let’s make<br />something <span>matter.</span></h2>
            <a className="contact-link" href={`mailto:${resume.email}`}>{resume.email} <Arrow diagonal /></a>
            <div className="contact-footer">
              <span>{resume.location}</span>
              <span>© {new Date().getFullYear()} {resume.name}</span>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
