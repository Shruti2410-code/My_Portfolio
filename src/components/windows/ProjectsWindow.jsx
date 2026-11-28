import { useMemo, useState } from 'react';
import projects from '../../data/projects';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const ENVELOPE_ORDER = ['what', 'how', 'tech'];

function Ticker({ items, reducedMotion, status }) {
  const text = items.length ? items.join(' // ') + ' // ' : 'TODO: provide stack // ';
  const isLiveBuild = status === 'in progress';
  const label = isLiveBuild ? 'LIVE BUILD' : 'TECH STACK';
  const labelClass = `projects-ticker__label${isLiveBuild ? '' : ' projects-ticker__label--stack'}`;

  if (reducedMotion) {
    return (
      <div className="projects-ticker" aria-label="Project tech stack">
        <span className={labelClass}>{label}</span>
        <div className="projects-ticker__static">
          <span className="projects-ticker__text">{text}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="projects-ticker" aria-label="Project tech stack">
      <span className={labelClass}>{label}</span>
      <div className="projects-ticker__track-wrap">
        <div className="projects-ticker__track">
          <span className="projects-ticker__text">{text}</span>
          <span className="projects-ticker__text" aria-hidden="true">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}

function EnvelopeCard({ id, envelope, selected, onToggle }) {
  return (
    <button
      type="button"
      className={`envelope${selected ? ' envelope--open envelope--selected' : ''}`}
      aria-expanded={selected}
      aria-controls="projects-letter"
      onClick={onToggle}
    >
      <span className="envelope__body">
        <span className="envelope__flap" aria-hidden="true" />
        <span className="envelope__paper" aria-hidden="true">
          <span className="envelope__paper-greeting">{envelope.greeting}</span>
          <span className="envelope__paper-line">{envelope.line}</span>
        </span>
      </span>
      <span className="envelope__label">{envelope.label}</span>
    </button>
  );
}

function LetterContent({ project, selected }) {
  if (!selected) {
    return <p className="projects-letter__prompt">Click an envelope to open it</p>;
  }

  if (selected === 'what') {
    return (
      <>
        <p className="projects-letter__label">// what it is</p>
        <p className="projects-letter__text">{project.summary}</p>
      </>
    );
  }

  if (selected === 'how') {
    return (
      <div className="projects-letter__services">
        {project.services.map((service, index) => (
          <p key={`${service.name}-${index}`} className="projects-letter__service">
            <span className="projects-letter__service-name">{service.name}</span>
            <span className="projects-letter__service-role"> ({service.role})</span>
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="projects-letter__chips">
      {project.stack.length ? (
        project.stack.map((item) => (
          <span key={item} className="projects-letter__chip">
            {item}
          </span>
        ))
      ) : (
        <span className="projects-letter__chip">TODO: provide tech stack</span>
      )}
    </div>
  );
}

export default function ProjectsWindow() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? '');
  const [selectedEnvelope, setSelectedEnvelope] = useState(null);
  const [showLearned, setShowLearned] = useState(false);

  const project = useMemo(
    () => projects.find((item) => item.id === activeProjectId) ?? projects[0],
    [activeProjectId],
  );

  if (!project) return null;

  const selectProject = (id) => {
    setActiveProjectId(id);
    setSelectedEnvelope(null);
    setShowLearned(false);
  };

  const toggleEnvelope = (id) => {
    setSelectedEnvelope((current) => (current === id ? null : id));
  };

  const viewCodeIsTodo = !project.links?.code || project.links.code.startsWith('TODO');

  return (
    <div className="projects-window">
      <div className="projects-window__files" aria-label="Project files">
        {projects.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`projects-window__file${item.id === project.id ? ' projects-window__file--active' : ''}`}
            onClick={() => selectProject(item.id)}
          >
            {item.file}
          </button>
        ))}
      </div>

      <Ticker items={project.stack} reducedMotion={reducedMotion} status={project.status} />

      <div className="projects-window__heading">
        <h2 className="projects-window__name">{project.name}</h2>
        <span
          className={`projects-window__status${project.status === 'completed' ? ' projects-window__status--completed' : ''}`}
        >
          {project.status}
        </span>
      </div>

      <div className="projects-window__envelopes">
        {ENVELOPE_ORDER.map((id) => (
          <EnvelopeCard
            key={id}
            id={id}
            envelope={project.envelopes[id]}
            selected={selectedEnvelope === id}
            onToggle={() => toggleEnvelope(id)}
          />
        ))}
      </div>

      <div
        id="projects-letter"
        key={selectedEnvelope ?? 'none'}
        className={`projects-letter${selectedEnvelope ? ' projects-letter--open' : ''}`}
        aria-live="polite"
      >
        <LetterContent project={project} selected={selectedEnvelope} />
      </div>

      <div className="projects-window__actions">
        {viewCodeIsTodo ? (
          <span className="projects-window__action projects-window__action--todo" role="link" aria-disabled="true">
            View code ({project.links.code})
          </span>
        ) : (
          <a
            className="projects-window__action"
            href={project.links.code}
            target="_blank"
            rel="noreferrer"
          >
            View code
          </a>
        )}
        <button
          type="button"
          className="projects-window__action projects-window__action--button"
          onClick={() => setShowLearned((value) => !value)}
        >
          What I learned
        </button>
      </div>
      {showLearned && (
        Array.isArray(project.learned) ? (
          <ul className="projects-window__learned-list">
            {project.learned.map((point, index) => (
              <li key={index} className="projects-window__learned-item">
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p className="projects-window__learned">{project.learned}</p>
        )
      )}
    </div>
  );
}