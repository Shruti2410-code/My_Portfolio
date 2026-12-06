import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const LINE_DELAY = 250;
const AUTO_RUN_MS = 400;

const FILE_NAME = 'AboutMe.java';
const JAVA_BADGE = 'Java 21';
const CONSOLE_TITLE = 'CONSOLE · JVM OUTPUT';
const QUICK_INSPECT_LABEL = 'Quick inspect:';
const BOOTING_TEXT = '> starting JVM...';
const QUICK_COMMANDS = [
  { label: '> open projects', tab: 'projects' },
  { label: '> show skills', tab: 'skills' },
  { label: '> view contests', tab: 'contests' },
];

const KEYWORDS = new Set([
  'public',
  'class',
  'void',
  'static',
  'new',
  'int',
  'boolean',
  'true',
  'false',
  'final',
]);

const TYPES = new Set(['String', 'List', 'AboutMe']);

function buildJavaCode() {
  return [
    '// AboutMe.java — Java 21',
    'public class AboutMe {',
    `    final String name = "${profile.name}";`,
    `    String role = "${profile.codeRole}";`,
    `    String building = "${profile.building}";`,
    `    int leetCodeRating = ${contest.rating};`,
    `    boolean openToSDE = ${profile.openToSDE};`,
    '    List<String> focus = List.of("Java", "Spring Boot");',
    '',
    '    public static void main(String[] args) {',
    '        new AboutMe().introduce(); // keep building',
    '    }',
    '}',
  ];
}

function buildOutputLines() {
  return [
    { kind: 'jvm', text: '[JVM] executing AboutMe.main()' },
    { kind: 'pair', key: 'Name', value: profile.name },
    { kind: 'pair', key: 'Role', value: profile.codeRole },
    { kind: 'pair', key: 'Building', value: profile.building },
    {
      kind: 'pair',
      key: 'LeetCode',
      value: `${contest.rating} rating | Top ${contest.topPercent}%`,
    },
    {
      kind: 'pair',
      key: 'Status',
      value: profile.openToSDE ? 'Open to SDE roles' : 'Not looking for SDE roles',
      tone: 'run',
    },
    { kind: 'done', text: 'Process finished with exit code 0' },
    { kind: 'success', text: profile.home.buildSuccessLine },
  ];
}

function renderJavaLine(line, lineIndex) {
  const parts = [];
  let key = 0;

  const push = (text, className) => {
    if (!text) return;
    key += 1;
    parts.push(
      className ? (
        <span key={`${lineIndex}-${key}`} className={className}>
          {text}
        </span>
      ) : (
        <span key={`${lineIndex}-${key}`}>{text}</span>
      ),
    );
  };

  let i = 0;
  while (i < line.length) {
    const ch = line[i];

    if (ch === '/' && line[i + 1] === '/') {
      push(line.slice(i), 'code-token--comment');
      break;
    }

    if (ch === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') j += 1;
      j = Math.min(j + 1, line.length);
      push(line.slice(i, j), 'code-token--string');
      i = j;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z_0-9]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      let className = null;
      if (KEYWORDS.has(word)) className = 'code-token--keyword';
      else if (TYPES.has(word)) className = 'code-token--type';
      push(word, className);
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) j += 1;
      push(line.slice(i, j), 'code-token--number');
      i = j;
      continue;
    }

    push(ch, null);
    i += 1;
  }

  return parts;
}

export default function RunCodeBlock({ onNavigate }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 768px)');
  const javaLines = useMemo(() => buildJavaCode(), []);
  const outputLines = useMemo(() => buildOutputLines(), []);
  const [status, setStatus] = useState('idle'); // idle | running | done
  const [visibleCount, setVisibleCount] = useState(0);
  const timers = useRef([]);
  const statusRef = useRef('idle');
  const runRef = useRef(() => {});

  const clearTimers = useCallback(() => {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
  }, []);

  const run = useCallback(() => {
    if (statusRef.current === 'running') return;
    clearTimers();
    statusRef.current = 'running';
    setStatus('running');
    setVisibleCount(0);

    if (reducedMotion) {
      setVisibleCount(outputLines.length);
      statusRef.current = 'done';
      setStatus('done');
      return;
    }

    const delay = isMobile ? 200 : LINE_DELAY;
    outputLines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setVisibleCount(index + 1);
          if (index === outputLines.length - 1) {
            statusRef.current = 'done';
            setStatus('done');
          }
        }, delay * (index + 1)),
      );
    });
  }, [clearTimers, isMobile, outputLines, reducedMotion]);

  useEffect(() => {
    runRef.current = run;
  }, [run]);

  useEffect(() => {
    const autoTimer = window.setTimeout(() => runRef.current(), AUTO_RUN_MS);
    timers.current.push(autoTimer);
    return () => window.clearTimeout(autoTimer);
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const buttonLabel =
    status === 'running'
      ? profile.home.runningLabel
      : status === 'done'
        ? profile.home.runAgainLabel
        : profile.home.runLabel;

  return (
    <div className="run-code">
      <div className="run-code__editor">
        <div className="run-code__header">
          <div className="run-code__file-group">
            <span className="run-code__file">{FILE_NAME}</span>
            <span className="run-code__badge">{JAVA_BADGE}</span>
          </div>
          <button
            type="button"
            className={`run-code__run${status === 'idle' ? ' run-code__run--pulse' : ''}`}
            onClick={run}
            disabled={status === 'running'}
          >
            <span className="run-code__run-icon" aria-hidden="true">
              ▶
            </span>
            {buttonLabel}
          </button>
        </div>
        <pre className="run-code__pre">
          <code>
            {javaLines.map((line, index) => (
              <span key={`${index}-${line}`} className="run-code__line">
                <span className="run-code__ln" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="run-code__code">{renderJavaLine(line, index)}</span>
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <div className="run-code__output">
        <div className="run-code__output-header">
          <span className="run-code__output-title">{CONSOLE_TITLE}</span>
          <button
            type="button"
            className="run-code__replay"
            onClick={run}
            disabled={status === 'running'}
          >
            {status === 'running' ? profile.home.runningLabel : profile.home.runAgainLabel}
          </button>
        </div>

        <div className="run-code__output-body" aria-live="polite">
          {visibleCount === 0 && (
            <p className="run-code__output-placeholder">{BOOTING_TEXT}</p>
          )}
          {outputLines.slice(0, visibleCount).map((line, index) => (
            <p
              key={`${index}-${line.kind}`}
              className={`run-code__output-line run-code__output-line--${line.kind}`}
            >
              {line.kind === 'pair' ? (
                <>
                  <span className="run-code__output-key">{line.key} :</span>
                  <span
                    className={`run-code__output-value${
                      line.tone === 'run' ? ' run-code__output-value--run' : ''
                    }`}
                  >
                    {line.value}
                  </span>
                </>
              ) : (
                <span>{line.text}</span>
              )}
            </p>
          ))}
        </div>

        <div className="run-code__quick">
          <span className="run-code__quick-label">{QUICK_INSPECT_LABEL}</span>
          <div className="run-code__quick-chips">
            {QUICK_COMMANDS.map((command) => (
              <button
                key={command.tab}
                type="button"
                className="run-code__chip"
                onClick={() => onNavigate?.(command.tab)}
              >
                {command.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
