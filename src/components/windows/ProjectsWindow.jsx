import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import projects from '../../data/projects';
import GatekeeperDiagram from './GatekeeperDiagram';

const ENVELOPE_ORDER = ['what', 'how', 'tech'];

const QR_PATTERN = ['11011', '10101', '11110', '01011', '11001'];
const BAR_HEIGHTS = [26, 38, 50, 62, 72, 82, 90, 96];
const BAR_COLORS = ['sky', 'gold', 'violet', 'emerald'];

function GatewayArt() {
  return (
    <svg className="pw-art" viewBox="0 0 320 120" role="img" aria-label="Client to gateway to services to MySQL architecture">
      <g className="pw-art__link">
        <line x1="68" y1="60" x2="96" y2="60" />
        <line x1="152" y1="60" x2="180" y2="60" />
        <line x1="236" y1="60" x2="264" y2="60" />
      </g>
      <g fill="none" strokeWidth="2">
        <rect className="pw-art__node pw-art__node--sky" x="12" y="40" width="56" height="40" rx="8" />
        <rect className="pw-art__node pw-art__node--gold" x="96" y="40" width="56" height="40" rx="8" />
        <rect className="pw-art__node pw-art__node--emerald" x="180" y="30" width="56" height="60" rx="8" />
        <rect className="pw-art__node pw-art__node--gold" x="264" y="40" width="56" height="40" rx="8" />
      </g>
      <g className="pw-art__label" textAnchor="middle">
        <text x="40" y="64">Client</text>
        <text x="124" y="64">Gateway</text>
        <text x="208" y="56">Auth /</text>
        <text x="208" y="68">Analytics</text>
        <text x="292" y="64">MySQL</text>
      </g>
    </svg>
  );
}

function EventifyArt() {
  const cells = [];
  QR_PATTERN.forEach((row, r) => {
    row.split('').forEach((cell, c) => {
      cells.push(
        <rect
          key={`${r}-${c}`}
          className={cell === '1' ? 'pw-art__qr-on' : 'pw-art__qr-off'}
          x={166 + c * 14}
          y={30 + r * 12}
          width="11"
          height="9"
          rx="2"
        />,
      );
    });
  });

  return (
    <svg className="pw-art" viewBox="0 0 320 120" role="img" aria-label="Event ticket with QR code and verified check">
      <g fill="none" strokeWidth="2">
        <rect className="pw-art__node pw-art__node--sky" x="16" y="30" width="134" height="60" rx="10" />
        <line className="pw-art__dash" x1="132" y1="32" x2="132" y2="88" />
      </g>
      <g className="pw-art__ticket-text">
        <text x="34" y="55">EVENT</text>
        <text x="34" y="74">PASS</text>
      </g>
      <g>{cells}</g>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle className="pw-art__node pw-art__node--emerald" cx="282" cy="60" r="24" />
        <polyline className="pw-art__check" points="271,60 279,68 294,50" />
      </g>
      <text className="pw-art__label" x="282" y="98" textAnchor="middle">verified</text>
    </svg>
  );
}

function VisualizerArt() {
  const bars = BAR_HEIGHTS.map((height, index) => {
    const active = index === 3 || index === 4 ? ' pw-art__bar--active' : '';
    return (
      <rect
        key={index}
        className={`pw-art__bar pw-art__bar--${BAR_COLORS[index % BAR_COLORS.length]}${active}`}
        x={24 + index * 36}
        y={100 - height}
        width="24"
        height={height}
        rx="3"
      />
    );
  });

  return (
    <svg className="pw-art" viewBox="0 0 320 120" role="img" aria-label="Ascending sorting bars with comparison highlights">
      <line className="pw-art__baseline" x1="16" y1="102" x2="304" y2="102" />
      <g>{bars}</g>
    </svg>
  );
}

function BannerArt({ themeType }) {
  if (themeType === 'gateway') return <GatewayArt />;
  if (themeType === 'eventify') return <EventifyArt />;
  return <VisualizerArt />;
}

function StatusPill({ status }) {
  const completed = status === 'completed';
  return (
    <span className={`pw-status${completed ? ' pw-status--completed' : ''}`}>
      {status}
    </span>
  );
}

function ProjectCard({ project, onInspect }) {
  const chips = (project.stack ?? []).slice(0, 4);

  return (
    <article className="pw-card">
      <div className="pw-card__banner">
        <BannerArt themeType={project.themeType} />
        <div className="pw-card__banner-status">
          <StatusPill status={project.status} />
        </div>
      </div>
      <div className="pw-card__body">
        <h3 className="pw-card__name">{project.name}</h3>
        <p className="pw-card__tagline">{project.tagline}</p>
        <div className="pw-card__chips" aria-label="Tech stack">
          {chips.map((item) => (
            <span key={item} className="pw-chip">{item}</span>
          ))}
        </div>
        <div className="pw-card__footer">
          <button type="button" className="pw-btn pw-btn--primary" onClick={onInspect}>
            Inspect Project <span aria-hidden="true">→</span>
          </button>
          <a
            className="pw-btn pw-btn--link"
            href={project.links.code}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function EnvelopeCard({ envelope, onOpen }) {
  return (
    <button
      type="button"
      className="pw-envelope"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Open letter: ${envelope.label}`}
    >
      <span className="pw-envelope__body">
        <span className="pw-envelope__paper" aria-hidden="true" />
        <span className="pw-envelope__flap" aria-hidden="true" />
        <span className="pw-envelope__seal" aria-hidden="true" />
      </span>
      <span className="pw-envelope__label">{envelope.label}</span>
    </button>
  );
}

function LetterBody({ project, type }) {
  if (type === 'what') {
    const learned = Array.isArray(project.learned) ? project.learned : [];
    return (
      <>
        <p className="pw-letter__lead">{project.envelopes.what.line}</p>
        <p className="pw-letter__paragraph">{project.summary}</p>
        <p className="pw-letter__eyebrow">Quick highlights</p>
        <div className="pw-letter__highlights">
          <span className="pw-letter__highlight">{project.services.length} services</span>
          <span className="pw-letter__highlight">{project.stack.length} technologies</span>
          <span className="pw-letter__highlight">{project.status}</span>
        </div>
        {learned.length > 0 && (
          <p className="pw-letter__footnote">Takeaways live in the Stack &amp; Learnings letter.</p>
        )}
      </>
    );
  }

  if (type === 'how') {
    return (
      <>
        <div className="pw-letter__blueprint" aria-label="System components">
          {project.services.map((service, index) => (
            <div key={`${service.name}-${index}`} className="pw-letter__bp-row">
              <span className="pw-letter__bp-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="pw-letter__bp-name">{service.name}</span>
              <span className="pw-letter__bp-role">{service.role}</span>
            </div>
          ))}
        </div>
        {project.id === 'gatekeeper' && <GatekeeperDiagram />}
      </>
    );
  }

  const learned = Array.isArray(project.learned) ? project.learned : [];
  return (
    <>
      <div className="pw-letter__chips" aria-label="Tech stack">
        {project.stack.map((item) => (
          <span key={item} className="pw-letter__chip">{item}</span>
        ))}
      </div>
      <h4 className="pw-letter__heading">What I Learned</h4>
      {learned.length > 0 ? (
        <ul className="pw-letter__learned">
          {learned.map((point, index) => (
            <li key={index} className="pw-letter__learned-item">{point}</li>
          ))}
        </ul>
      ) : (
        <p className="pw-letter__paragraph">No notes yet.</p>
      )}
    </>
  );
}

export default function ProjectsWindow({ onNavigate }) {
  const [view, setView] = useState('grid');
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? '');
  const [openEnvelope, setOpenEnvelope] = useState(null);
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const project = useMemo(
    () => projects.find((item) => item.id === activeProjectId) ?? projects[0],
    [activeProjectId],
  );

  const closeLetter = useCallback(() => {
    setOpenEnvelope(null);
    const previous = lastFocusedRef.current;
    if (previous && typeof previous.focus === 'function') {
      window.requestAnimationFrame(() => previous.focus());
    }
  }, []);

  useEffect(() => {
    if (!openEnvelope) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLetter();
    };
    document.addEventListener('keydown', handleKeyDown);
    dialogRef.current?.focus();
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [openEnvelope, closeLetter]);

  if (!project) return null;

  const openLetter = (id) => {
    lastFocusedRef.current = document.activeElement;
    setOpenEnvelope(id);
  };

  const inspectProject = (id) => {
    setActiveProjectId(id);
    setOpenEnvelope(null);
    setView('inspector');
  };

  const backToGrid = () => {
    setOpenEnvelope(null);
    setView('grid');
  };

  let prevId = null;
  let nextId = null;
  if (openEnvelope) {
    const index = ENVELOPE_ORDER.indexOf(openEnvelope);
    prevId = ENVELOPE_ORDER[(index - 1 + ENVELOPE_ORDER.length) % ENVELOPE_ORDER.length];
    nextId = ENVELOPE_ORDER[(index + 1) % ENVELOPE_ORDER.length];
  }

  const stack = project.stack ?? [];

  return (
    <div className="pw">
      {view === 'grid' ? (
        <section className="pw-grid-view" aria-label="Projects showcase">
          <header className="pw-header">
            <h2 className="pw-title">Projects</h2>
            <p className="pw-subtitle">
              Selected backend systems, full-stack builds, and Java apps. Click any project to inspect it.
            </p>
          </header>
          <div className="pw-grid">
            {projects.map((item) => (
              <ProjectCard
                key={item.id}
                project={item}
                onInspect={() => inspectProject(item.id)}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="pw-inspector" aria-label={`${project.name} inspector`}>
          <div className="pw-inspector__topbar">
            <button type="button" className="pw-back" onClick={backToGrid}>
              <span aria-hidden="true">←</span> All Projects
            </button>
            <div className="pw-switcher" aria-label="Switch project">
              {projects.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pw-switcher__pill${item.id === project.id ? ' pw-switcher__pill--active' : ''}`}
                  aria-pressed={item.id === project.id}
                  onClick={() => {
                    setActiveProjectId(item.id);
                    setOpenEnvelope(null);
                  }}
                >
                  {item.file}
                </button>
              ))}
            </div>
          </div>

          <div className="pw-hero">
            <div className="pw-hero__main">
              <h2 className="pw-hero__name">{project.name}</h2>
              <StatusPill status={project.status} />
            </div>
            <div className="pw-hero__stack" aria-label="Tech stack">
              {stack.map((item) => (
                <span key={item} className="pw-chip">{item}</span>
              ))}
            </div>
            <div className="pw-hero__actions">
              <a
                className="pw-btn pw-btn--primary"
                href={project.links.code}
                target="_blank"
                rel="noreferrer"
              >
                View Code on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <p className="pw-prompt">Choose a sealed note to open the letter</p>
          <div className="pw-envelopes">
            {ENVELOPE_ORDER.map((id) => (
              <EnvelopeCard
                key={id}
                envelope={project.envelopes[id]}
                onOpen={() => openLetter(id)}
              />
            ))}
          </div>
        </section>
      )}

      {openEnvelope && (
        <div
          className="pw-letter-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLetter();
          }}
        >
          <div
            className="pw-letter"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} — ${project.envelopes[openEnvelope].label}`}
            ref={dialogRef}
            tabIndex={-1}
          >
            <header className="pw-letter__header">
              <div className="pw-letter__head-meta">
                <span className="pw-letter__badge">{project.name}</span>
                <span className="pw-letter__greeting">{project.envelopes[openEnvelope].greeting}</span>
              </div>
              <button
                type="button"
                className="pw-letter__close"
                aria-label="Close letter"
                onClick={closeLetter}
              >
                ×
              </button>
            </header>

            <div className="pw-letter__body" key={`${project.id}-${openEnvelope}`}>
              <LetterBody project={project} type={openEnvelope} />
            </div>

            <footer className="pw-letter__footer">
              <button
                type="button"
                className="pw-letter__nav"
                onClick={() => setOpenEnvelope(prevId)}
              >
                <span aria-hidden="true">←</span> {project.envelopes[prevId].label}
              </button>
              <button
                type="button"
                className="pw-letter__nav"
                onClick={() => setOpenEnvelope(nextId)}
              >
                {project.envelopes[nextId].label} <span aria-hidden="true">→</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
