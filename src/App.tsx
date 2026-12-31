import { background, profile, projects, skills } from './content';
import { Magnetic, Tile, usePageMotion } from './motion';
import { Opening } from './Opening';

/** Small drawings of what each project does. */
function Visual({ kind }: { kind: string }) {
  if (kind === 'board') {
    return (
      <div className="visual board" aria-hidden="true">
        {[3, 2, 1].map((count, lane) => (
          <div className="lane" key={lane}>
            {Array.from({ length: count }, (_, i) => <i key={i} />)}
          </div>
        ))}
        <i className="moving" />
      </div>
    );
  }
  if (kind === 'gallery') {
    return (
      <div className="visual gallery" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <i key={i} />)}
      </div>
    );
  }
  return (
    <div className="visual menu" aria-hidden="true">
      {[85, 40, 65, 12].map((stock) => (
        <span key={stock}><i /><b><em style={{ width: `${stock}%` }} className={stock < 20 ? 'low' : ''} /></b></span>
      ))}
    </div>
  );
}

export default function App() {
  usePageMotion();
  const [featured, ...rest] = [...projects].sort((a, b) => Number(b.visual === 'board') - Number(a.visual === 'board'));

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <header className="nav glass">
        <a href="#top" className="name">{profile.name}</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <Opening />

        <section id="projects" className="section">
          <span className="light one" data-drift="160" aria-hidden="true" />
          <h2 data-split>Projects</h2>
          <div className="bento projects">
            {[featured, ...rest].map((p, i) => (
              <Tile key={p.name} className={i === 0 ? 'big' : 'side'}>
                <Visual kind={p.visual} />
                <div className="words">
                  <h3>{p.name}</h3>
                  <p className="meta">{p.role}, {p.dates}</p>
                  <p>{p.summary}</p>
                  <p className="meta">{p.stack.join(', ')}</p>
                  {p.links && (
                    <p className="tile-links">
                      {p.links.map((l) => <a key={l.url} href={l.url}>{l.label}</a>)}
                    </p>
                  )}
                </div>
              </Tile>
            ))}
          </div>
        </section>

        <section id="background" className="section">
          <span className="light two" data-drift="200" aria-hidden="true" />
          <h2 data-split>Background</h2>
          <div className="bento background">
            <Tile className="tools">
              <h3>What I work with</h3>
              <dl>
                {skills.map((s) => (
                  <div key={s.area}><dt>{s.area}</dt><dd>{s.items}</dd></div>
                ))}
              </dl>
            </Tile>
            {background.map((b) => (
              <Tile className="past" key={b.title}>
                <h3>{b.title}</h3>
                <p className="meta">{b.place}, {b.dates}</p>
                <p>{b.detail}</p>
              </Tile>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <span className="light three" data-drift="120" aria-hidden="true" />
          <h2 data-split>Looking for a graduate in software or security?</h2>
          <Magnetic><a className="button large" href={`mailto:${profile.email}`}>{profile.email}</a></Magnetic>
          <p className="links">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </section>
      </main>
      <footer>© 2026 {profile.name}</footer>
    </>
  );
}
