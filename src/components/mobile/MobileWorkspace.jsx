import { Fragment } from 'react';
import ProfileGlow from '../home/ProfileGlow';
import RunCodeBlock from '../home/RunCodeBlock';
import ContactWindow from '../windows/ContactWindow';
import ContestsWindow from '../windows/ContestsWindow';
import ProjectsWindow from '../windows/ProjectsWindow';
import SkillsWindow from '../windows/SkillsWindow';
import { FileIcon } from '../shell/Explorer';
import { DIVIDER_PREFIX, EXPLORER_FILES, NEXT_FILE_LABEL, WORKSPACE_FILES } from '../../data/workspace';

const pad = (value) => String(value).padStart(2, '0');

// Mobile shows every "file" as a stacked window; the tab strip scrolls between them.
export default function MobileWorkspace({ containerRef, onNavigate, onCopied }) {
  const views = {
    about: (
      <>
        <ProfileGlow onNavigate={onNavigate} />
        <RunCodeBlock onNavigate={onNavigate} />
      </>
    ),
    skills: <SkillsWindow onNavigate={onNavigate} />,
    contact: <ContactWindow onNavigate={onNavigate} onCopied={onCopied} />,
    projects: <ProjectsWindow onNavigate={onNavigate} />,
    contests: <ContestsWindow onNavigate={onNavigate} />,
  };

  return (
    <div className="mobile-layout" ref={containerRef}>
      {WORKSPACE_FILES.map((file, index) => {
        const nextFile = WORKSPACE_FILES[(index + 1) % WORKSPACE_FILES.length];

        return (
          <Fragment key={file.id}>
            {index > 0 && (
              <div className="mobile-divider" aria-hidden="true">
                <span>{`${DIVIDER_PREFIX} ${file.title}`}</span>
              </div>
            )}
            <section
              id={`file-${file.id}`}
              className="mobile-file"
              data-file={file.id}
              data-ext={file.ext}
              aria-label={file.title}
            >
              <header className="mobile-file__bar">
                <FileIcon icon={file.icon} ext={file.ext} />
                <span className="mobile-file__name">{file.title}</span>
                <span className="mobile-file__folder">{file.folder}</span>
                <span className="mobile-file__counter" aria-hidden="true">
                  {pad(file.number)} / {pad(EXPLORER_FILES.length)}
                </span>
              </header>
              <div className="mobile-file__body">
                {views[file.id]}
                <footer className="mobile-file__footer">
                  <button
                    type="button"
                    className="mobile-next"
                    onClick={() => onNavigate?.(nextFile.id)}
                  >
                    {NEXT_FILE_LABEL} {nextFile.title} <span aria-hidden="true">→</span>
                  </button>
                </footer>
              </div>
            </section>
          </Fragment>
        );
      })}
    </div>
  );
}
