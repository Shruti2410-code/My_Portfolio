import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../../data/site';
import { assembleEmail, copyText } from '../../utils/clipboard';

function displayUrl(url) {
  if (typeof url !== 'string' || !url) return '';
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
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

function ContactCard({ label, value, href, icon, external, onCopied }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await copyText(value);
      setCopied(true);
      onCopied?.();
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
          {copied ? CONTACT.labels.copied : CONTACT.labels.copy}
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

export default function ContactWindow({ onNavigate, onCopied }) {
  const email = assembleEmail(CONTACT.emailParts);
  const links = CONTACT.links ?? {};

  const copyEmail = async () => {
    try {
      await copyText(email);
      onCopied?.();
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  };

  return (
    <div className="contact-view">
      <div className="contact-view__header">
        <div className="contact-view__file">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5" />
            <path d="m10 13 2 2-2 2M15 17h2" />
          </svg>
          <span>{CONTACT.file}</span>
        </div>
        <span className="contact-view__file-note">{CONTACT.note}</span>
      </div>

      <section className="contact-view__banner">
        <span className="contact-view__banner-dot" aria-hidden="true" />
        <div className="contact-view__banner-text">
          <p className="contact-view__banner-title">{CONTACT.banner.title}</p>
          <p className="contact-view__banner-note">{CONTACT.banner.note}</p>
        </div>
      </section>

      <div className="contact-view__grid">
        <ContactCard
          label={CONTACT.labels.email}
          value={email}
          href={email ? `mailto:${email}` : null}
          icon="email"
          onCopied={onCopied}
        />
        <ContactCard
          label={CONTACT.labels.linkedin}
          value={displayUrl(links.linkedin)}
          href={links.linkedin}
          icon="linkedin"
          external
          onCopied={onCopied}
        />
        <ContactCard
          label={CONTACT.labels.github}
          value={displayUrl(links.github)}
          href={links.github}
          icon="github"
          external
          onCopied={onCopied}
        />
        <ContactCard
          label={CONTACT.labels.leetcode}
          value={displayUrl(links.leetcode)}
          href={links.leetcode}
          icon="leetcode"
          external
          onCopied={onCopied}
        />
      </div>

      <footer className="contact-view__actions">
        <button type="button" className="contact-view__copy-email" onClick={copyEmail}>
          {CONTACT.labels.copyEmail}
        </button>
        <a
          className="contact-view__primary"
          href={CONTACT.resumePath}
          download={CONTACT.resumeFileName}
        >
          {CONTACT.labels.resume}
        </a>
        <a className="contact-view__secondary" href={email ? `mailto:${email}` : undefined}>
          {CONTACT.labels.sendEmail}
        </a>
      </footer>
    </div>
  );
}
