import ProfileGlow from '../home/ProfileGlow';
import RunCodeBlock from '../home/RunCodeBlock';
import ContactWindow from '../windows/ContactWindow';
import ContestsWindow from '../windows/ContestsWindow';
import ProjectsWindow from '../windows/ProjectsWindow';
import SkillsWindow from '../windows/SkillsWindow';
import { FileIcon } from '../shell/Explorer';
import { WORKSPACE_FILES } from '../../data/workspace';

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
      {WORKSPACE_FILES.map((file) => (
        <section
          key={file.id}
          id={`file-${file.id}`}
          className="mobile-file"
          data-file={file.id}
          aria-label={file.title}
        >
          <header className="mobile-file__bar">
            <FileIcon icon={file.icon} ext={file.ext} />
            <span className="mobile-file__name">{file.title}</span>
            <span className="mobile-file__folder">{file.folder}</span>
          </header>
          <div className="mobile-file__body">{views[file.id]}</div>
        </section>
      ))}
    </div>
  );
}
