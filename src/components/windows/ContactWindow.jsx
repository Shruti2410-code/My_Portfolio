import { useEffect, useRef, useState } from 'react';
import profile from '../../data/profile';

function assembleEmail(parts) {
  if (!Array.isArray(parts) || parts.length === 0) return 'TODO: provide email';
  if (parts.length === 2) return `${parts[0]}@${parts[1]}`;
  return parts.join(' ');
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function ContactRow({ label, value, href }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await copyText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const isTodo = typeof value === 'string' && value.startsWith('TODO');

  return (
    <div className="contact-row">
      <span className="contact-row__label">{label}</span>
      {href && !isTodo ? (
        <a className="contact-row__value contact-row__link" href={href} target="_blank" rel="noreferrer">
          {value}
        </a>
      ) : (
        <span className={`contact-row__value${isTodo ? ' contact-row__value--todo' : ''}`}>{value}</span>
      )}
      <button type="button" className="contact-row__copy" onClick={handleCopy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function ContactWindow() {
  const email = assembleEmail(profile.emailParts);
  const resumeIsTodo = !profile.resume || profile.resume.startsWith('TODO');

  return (
    <div className="contact-window">
      <p className="contact-window__intro">Open to SDE roles</p>

      <div className="contact-window__rows">
        <ContactRow label="Email" value={email} href={email.startsWith('TODO') ? null : `mailto:${email}`} />
        <ContactRow
          label="LinkedIn"
          value="linkedin.com/in/shrutipjp"
          href={profile.links.linkedin}
        />
        <ContactRow
          label="GitHub"
          value="github.com/Shruti2410-code"
          href={profile.links.github}
        />
        <ContactRow
          label="LeetCode"
          value="Shruti_2410"
          href={profile.links.leetcode}
        />
      </div>

      {resumeIsTodo ? (
        <span className="contact-window__resume contact-window__resume--todo" aria-disabled="true">
          Download resume ({profile.resume})
        </span>
      ) : (
        <a className="contact-window__resume" href={profile.resume} download="Shruti_Prajapati_Resume.pdf">
          Download resume
        </a>
      )}
    </div>
  );
}