import { useEffect, useRef, useState } from 'react';
import profile from '../../data/profile';

function assembleEmail(parts) {
  if (!Array.isArray(parts) || parts.length === 0) return '';
  if (parts.length === 2) return `${parts[0]}@${parts[1]}`;
  return parts.join(' ');
}

function displayUrl(url) {
  if (typeof url !== 'string' || !url) return '';
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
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

function ContactIcon({ kind }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'contact-view__icon-svg',
    'aria-hidden': true,
  };

  if (kind === 'email') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  if (kind === 'linkedin') {
    return (
      <svg {...shared}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4" />
      </svg>
    );
  }
  if (kind === 'github') {
    return (
      <svg {...shared}>
        <circle cx="6" cy="5" r="2" />
        <circle cx="18" cy="7" r="2" />
        <circle cx="6" cy="19" r="2" />
        <path d="M6 7v10M8 6h4a4 4 0 0 1 4 4v1" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M8 4c-2 0-3 1-3 3v2c0 1-.5 2-2 2 1.5 0 2 1 2 2v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1 .5 2 2 2-1.5 0-2 1-2 2v2c0 2-1 3-3 3" />
      <path d="m10 12 2 2 3-4" />
    </svg>
  );
}

function ContactCard({ label, value, href, icon, external }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await copyText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const openInNewTab = Boolean(external && href && /^https?:/.test(href));

  return (
    <article className="contact-view__card">
      <div className="contact-view__card-head">
        <span className={`contact-view__icon contact-view__icon--${icon}`}>
          <ContactIcon kind={icon} />
        </span>
        <span className="contact-view__card-label">{label}</span>
        <button
          type="button"
          className={`contact-view__copy${copied ? ' contact-view__copy--copied' : ''}`}
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      {href ? (
        <a
          className="contact-view__card-link"
          href={href}
          {...(openInNewTab ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {value}
        </a>
      ) : (
        <span className="contact-view__card-link contact-view__card-link--static">{value || '—'}</span>
      )}
    </article>
  );
}

export default function ContactWindow({ onNavigate }) {
  const email = assembleEmail(profile.emailParts);
  const links = profile.links ?? {};

  return (
    <div className="contact-view">
      <div className="contact-view__header">
        <div className="contact-view__file">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5" />
            <path d="m10 13 2 2-2 2M15 17h2" />
          </svg>
          <span>Contact.java</span>
        </div>
        <span className="contact-view__file-note">// say hello</span>
      </div>

      <section className="contact-view__banner">
        <span className="contact-view__banner-dot" aria-hidden="true" />
        <div className="contact-view__banner-text">
          <p className="contact-view__banner-title">Open to SDE &amp; Java Backend Roles</p>
          <p className="contact-view__banner-note">Fastest response via Email or LinkedIn.</p>
        </div>
      </section>

      <div className="contact-view__grid">
        <ContactCard label="Email" value={email} href={email ? `mailto:${email}` : null} icon="email" />
        <ContactCard label="LinkedIn" value={displayUrl(links.linkedin)} href={links.linkedin} icon="linkedin" external />
        <ContactCard label="GitHub" value={displayUrl(links.github)} href={links.github} icon="github" external />
        <ContactCard label="LeetCode" value={displayUrl(links.leetcode)} href={links.leetcode} icon="leetcode" external />
      </div>

      <footer className="contact-view__actions">
        <a className="contact-view__primary" href={profile.resume} download="Shruti_Prajapati_Resume.pdf">
          Download Resume (PDF)
        </a>
        <a className="contact-view__secondary" href={email ? `mailto:${email}` : undefined}>
          Send Email Directly
        </a>
      </footer>
    </div>
  );
}
