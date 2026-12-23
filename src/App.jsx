import './App.css';
import Nav from './components/Nav';
import Gallery from './components/Gallery';
import BackToTop from './components/Extras';
import { useReveal } from './components/useReveal';
import * as d from './data';

const { profile } = d;

function Section({ id, eyebrow, title, children, alt }) {
  return (
    <section id={id} className={`section ${alt ? 'section--alt' : ''}`}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

const Tags = ({ list }) => (
  <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>
);

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav name={profile.name} />

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <p className="eyebrow">{profile.title}</p>
              <h1>{profile.name}</h1>
              <p className="hero__aff">{profile.affiliation}</p>
              <p className="hero__tag">{profile.tagline}</p>
              <div className="hero__cta">
                <a className="btn" href="#research">Explore research</a>
                <a className="btn btn--ghost" href={profile.cv} download>Download CV</a>
              </div>
              <div className="social">
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={profile.links.researchgate} target="_blank" rel="noreferrer">ResearchGate</a>
                <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
            <figure className="hero__photo">
              <img src={d.heroPhoto} alt="Portrait of Chethan V A at the TIGER Symposium, Sweden" />
            </figure>
          </div>
        </section>

        <div className="recent"><div className="container"><strong>Recent</strong><span>TIGER Symposium, Sweden · Sep 2026</span><span>GGHS Symposium, New Delhi · Oct 2026</span><span>EGU General Assembly, Vienna · May 2026</span></div></div>

        {/* About */}
        <Section id="about" eyebrow="About" title="Hello, I’m Chethan">
          <div className="about">
            <div className="prose">
              {d.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <h3>Research interests</h3>
              <Tags list={d.interests} />
            </div>
            <ul className="facts">
              {d.facts.map((f) => (
                <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
              ))}
            </ul>
          </div>
          <h3 className="mt">Education</h3>
          <ol className="timeline">
            {d.education.map((e) => (
              <li key={e.degree}>
                <time>{e.period}</time>
                <div>
                  <strong>{e.school}</strong>
                  <span>{e.degree} · {e.score}</span>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Research */}
        <Section id="research" eyebrow="Research" title="Research themes & dissertation work" alt>
          <div className="cards cards--3">
            {d.researchThemes.map((t) => (
              <article className="card" key={t.title}>
                <span className="card__icon" aria-hidden="true">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
          <div className="stack">
            {d.dissertation.map((p) => (
              <article className="project" key={p.title}>
                {p.image && <img src={p.image} alt="" loading="lazy" />}
                <div>
                  <div className="meta"><span className="pill">{p.status}</span><time>{p.period}</time></div>
                  <h3>{p.title}</h3>
                  <p className="advisor">{p.advisor}</p>
                  <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  <Tags list={p.tags} />
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt">Talks & conferences</h3>
          <ol className="timeline">
            {d.talks.map((t) => (
              <li key={t.event}>
                <time>{t.date}</time>
                <div>
                  <strong>{t.event}</strong>
                  <span>{t.place}{t.note ? ` · ${t.note}` : ''}</span>
                  <em>{t.title}</em>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Publications */}
        <Section id="publications" eyebrow="Publications" title="Peer-reviewed publications">
          <ol className="pubs">
            {d.publications.map((p) => (
              <li key={p.doi}>
                <span className="year">{p.year}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p className="authors">{p.authors}</p>
                  <p className="venue">{p.venue}</p>
                  <a href={p.doi} target="_blank" rel="noreferrer">DOI ↗</a>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">
            Full list on <a href={profile.links.researchgate} target="_blank" rel="noreferrer">ResearchGate</a>.
          </p>
        </Section>

        {/* Projects */}
        <Section id="projects" eyebrow="Projects" title="Research projects & fieldwork" alt>
          <div className="cards cards--2">
            {d.projects.map((p) => (
              <article className="card" key={p.title}>
                <div className="meta"><span className="pill">{p.kind}</span><time>{p.period}</time></div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Tags list={p.tags} />
              </article>
            ))}
          </div>
          <h3 className="mt">Fieldwork</h3>
          {d.fieldwork.map((f) => (
            <div className="field" key={f.title}>
              <div>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
              <div className="field__imgs">
                {f.images.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />)}
              </div>
            </div>
          ))}
        </Section>

        {/* CV */}
        <Section id="cv" eyebrow="Curriculum vitae" title="CV">
          <p className="lead">
            <a className="btn" href={profile.cv} download>Download full CV (PDF)</a>
          </p>
          <div className="cv">
            <div>
              <h3>Awards & honours</h3>
              <ol className="timeline timeline--compact">
                {d.awards.map((a) => <li key={a.text}><time>{a.year}</time><div>{a.text}</div></li>)}
              </ol>
              <h3 className="mt">Training & workshops</h3>
              <ol className="timeline timeline--compact">
                {d.training.map((t) => (
                  <li key={t.title}><time>{t.date}</time><div><strong>{t.title}</strong><span>{t.place}</span><em>{t.text}</em></div></li>
                ))}
              </ol>
            </div>
            <div>
              <h3>Skills</h3>
              {d.skills.map((s) => (
                <div className="skill" key={s.group}>
                  <h4>{s.group}</h4>
                  <Tags list={s.items} />
                </div>
              ))}
              <h3 className="mt">Relevant coursework</h3>
              <Tags list={d.coursework} />
              <h3 className="mt">Service & outreach</h3>
              <ul className="plain">{d.service.map((s) => <li key={s}>{s}</li>)}</ul>
              <h3 className="mt">Sports</h3>
              <ul className="plain">{d.sportsAwards.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt">Moments</h3>
          <Gallery items={d.gallery} />
        </Section>

        {/* Contact */}
        <Section id="contact" eyebrow="Contact" title="Get in touch" alt>
          <div className="contact">
            <p>
              I’m happy to discuss collaborations in satellite gravimetry, ocean tides and hydrology. Email is the best way to reach me.
            </p>
            <ul className="contact__list">
              <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><span>Address</span>ICWaR, Indian Institute of Science, Bangalore 560012, India</li>
              <li><span>LinkedIn</span><a href={profile.links.linkedin} target="_blank" rel="noreferrer">chethan-v-a</a></li>
              <li><span>ResearchGate</span><a href={profile.links.researchgate} target="_blank" rel="noreferrer">Chethan-V-A-2</a></li>
              <li><span>GitHub</span><a href={profile.links.github} target="_blank" rel="noreferrer">chethanram7009</a></li>
            </ul>
          </div>
        </Section>
      </main>

      <BackToTop />
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name} · Indian Institute of Science, Bangalore</div>
      </footer>
    </>
  );
}
