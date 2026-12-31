import type { ReactNode } from 'react';
import { background, profile, projects, skills } from './content';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="top">
        <a href="#main" className="name">{profile.name}</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <div className="intro">
          <h1>{profile.headline}</h1>
          <p>{profile.intro}</p>
          <div className="actions">
            <a className="button" href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>

        <Section id="projects" title="Projects">
          {projects.map((p) => (
            <article key={p.name} className="entry">
              <h3>{p.name}</h3>
              <p className="meta">{p.role}, {p.dates}</p>
              <p>{p.summary}</p>
              <p className="stack">{p.stack.join(', ')}</p>
            </article>
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="background" title="Background">
          {background.map((b) => (
            <article key={b.title} className="entry">
              <h3>{b.title}</h3>
              <p className="meta">{b.place}, {b.dates}</p>
              <p>{b.detail}</p>
            </article>
          ))}
        </Section>

        <Section id="contact" title="Contact">
          <p>The best way to reach me is by email.</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </Section>
      </main>

      <footer>© 2026 {profile.name}</footer>
    </div>
  );
}
