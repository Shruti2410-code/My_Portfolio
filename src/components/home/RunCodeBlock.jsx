import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const LINE_DELAY = 500;

function buildOutputLines() {
  return [
    '> Running AboutMe.main()...',
    `Name       : ${profile.name}`,
    `Role       : ${profile.codeRole}`,
    `Building   : ${profile.building}`,
    `LeetCode   : ${contest.rating} rating | Top ${contest.topPercent}%`,
    `Status     : ${profile.openToSDE ? 'Open to SDE roles' : 'Not looking for SDE roles'}`,
    'Process finished with exit code 0',
  ];
}

function buildJavaCode() {
  return [
    'public class AboutMe {',
    `    String name = "${profile.name}";`,
    `    String role = "${profile.codeRole}";`,
    `    String building = "${profile.building}";`,
    `    int leetCodeRating = ${contest.rating};`,
    `    boolean openToSDE = ${profile.openToSDE};`,
    '',
    '    void introduce() {',
    '        System.out.println("Name       : " + name);',
    '        System.out.println("Role       : " + role);',
    '        System.out.println("Building   : " + building);',
    '        System.out.println("LeetCode   : " + leetCodeRating + " rating | Top ' +
      contest.topPercent +
      '%");',
    '        System.out.println("Status     : " + (openToSDE ? "Open to SDE roles" : "Not looking"));',
    '    }',
    '',
    '    public static void main(String[] args) {',
    '        new AboutMe().introduce();',
    '    }',
    '}',
  ];
}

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
]);

const TYPES = new Set(['String']);

function tokenClass(token) {
  if (KEYWORDS.has(token)) return 'code-token--keyword';
  if (TYPES.has(token)) return 'code-token--keyword';
  if (/^-?\d+(?:\.\d+)?$/.test(token)) return 'code-token--number';
  return null;
}

function renderJavaLine(line, lineIndex) {
  const parts = [];
  let i = 0;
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

  while (i < line.length) {
    const ch = line[i];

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
      push(word, tokenClass(word));
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) j += 1;
      const num = line.slice(i, j);
      push(num, tokenClass(num));
      i = j;
      continue;
    }

    push(ch, null);
    i += 1;
  }

  return parts;
}

export default function RunCodeBlock() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const outputLines = useMemo(() => buildOutputLines(), []);
  const javaLines = useMemo(() => buildJavaCode(), []);
  const [status, setStatus] = useState('idle'); // idle | running | done
  const [visibleCount, setVisibleCount] = useState(0);
  const timers = useRef([]);

  const clearTimers = useCallback(() => {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const run = useCallback(() => {
    if (status === 'running') return;
    clearTimers();
    setVisibleCount(0);
    setStatus('running');

    if (reducedMotion) {
      setVisibleCount(outputLines.length);
      setStatus('done');
      return;
    }

    outputLines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setVisibleCount(index + 1);
          if (index === outputLines.length - 1) {
            setStatus('done');
          }
        }, LINE_DELAY * (index + 1)),
      );
    });
  }, [clearTimers, outputLines, reducedMotion, status]);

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
          <span className="run-code__file">AboutMe.java</span>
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
        <p className="run-code__output-title">{profile.home.outputTitle}</p>
        <div className="run-code__output-body">
          <div className="run-code__output-spacer" aria-hidden="true">
            {outputLines.map((line, index) => (
              <p key={`spacer-${index}-${line}`} className="run-code__output-line">
                {line}
              </p>
            ))}
          </div>
          <div className="run-code__output-live" aria-live="polite">
            {outputLines.slice(0, visibleCount).map((line, index) => (
              <p key={`live-${index}-${line}`} className="run-code__output-line run-code__output-line--visible">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}