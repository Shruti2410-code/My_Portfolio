import { useState } from 'react';
import contest from '../../data/contest';
import profile from '../../data/profile';

const GRAPH_WIDTH = 720;
const GRAPH_HEIGHT = 220;
const PAD_X = 46;
const PAD_TOP = 26;
const PAD_BOTTOM = 34;
const INNER_W = GRAPH_WIDTH - PAD_X * 2;
const INNER_H = GRAPH_HEIGHT - PAD_TOP - PAD_BOTTOM;

function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value);
}

function getGraphModel() {
  const history =
    Array.isArray(contest.history) && contest.history.length > 1
      ? contest.history
      : [contest.rating, contest.rating];
  const min = Math.min(...history);
  const max = Math.max(...history);
  const range = max - min || 1;
  const low = min - range * 0.12;
  const high = max + range * 0.12;
  const project = (value) => PAD_TOP + (1 - (value - low) / (high - low)) * INNER_H;

  const points = history.map((value, index) => ({
    x: PAD_X + (index / (history.length - 1)) * INNER_W,
    y: project(value),
    value,
  }));
  const grid = [max, (min + max) / 2, min].map((value) => ({ value, y: project(value) }));

  return { history, points, grid, baseline: PAD_TOP + INNER_H };
}

function StatIcon({ kind }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'contests-view__icon-svg',
    'aria-hidden': true,
  };

  if (kind === 'calendar') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 11h18" />
      </svg>
    );
  }
  if (kind === 'code') {
    return (
      <svg {...shared}>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
      </svg>
    );
  }
  if (kind === 'activity') {
    return (
      <svg {...shared}>
        <path d="M3 12h4l3-8 4 16 3-8h4" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

function RatingGraph() {
  const [active, setActive] = useState(null);
  const { history, points, grid, baseline } = getGraphModel();
  const polyline = points.map((point) => `${point.x},${point.y}`).join(' ');
  const areaPath = `M ${points[0].x} ${baseline} ${points
    .map((point) => `L ${point.x} ${point.y}`)
    .join(' ')} L ${points[points.length - 1].x} ${baseline} Z`;
  const last = points[points.length - 1];
  const labels = Array.isArray(contest.historyLabels) ? contest.historyLabels : [];
  const readout =
    active === null
      ? `Contest #${history.length} · Rating ${history[history.length - 1]}`
      : `Contest #${active + 1} · Rating ${history[active]}`;

  return (
    <section className="contests-view__card" aria-label="Rating history">
      <div className="contests-view__graph-head">
        <span className="contests-view__graph-title">RATING PROGRESSION</span>
        <span className="contests-view__readout" aria-live="polite">{readout}</span>
      </div>
      <svg
        className="contests-view__svg"
        viewBox={`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`}
        role="img"
        aria-label="LeetCode rating history graph"
      >
        <defs>
          <linearGradient id="contestAreaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {grid.map((line) => (
          <g key={line.value}>
            <line
              x1={PAD_X}
              x2={GRAPH_WIDTH - PAD_X}
              y1={line.y}
              y2={line.y}
              stroke="var(--border)"
              strokeDasharray="4 6"
            />
            <text x={PAD_X - 10} y={line.y + 4} textAnchor="end" className="contests-view__axis-label">
              {Math.round(line.value)}
            </text>
          </g>
        ))}

        <path className="contests-view__area" d={areaPath} />
        <polyline className="contests-view__line" points={polyline} />

        {points.map((point, index) => {
          const isLast = index === points.length - 1;
          const isActive = active === index;
          return (
            <g
              key={`${point.x}-${point.value}`}
              className="contests-view__point"
              tabIndex={0}
              role="img"
              aria-label={`Contest ${index + 1}: rating ${point.value}`}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
            >
              <title>{`Contest #${index + 1} · Rating ${point.value}`}</title>
              <circle cx={point.x} cy={point.y} r="13" fill="transparent" />
              <circle
                className={`contests-view__dot${isLast ? ' contests-view__dot--last' : ''}${isActive ? ' contests-view__dot--active' : ''}`}
                cx={point.x}
                cy={point.y}
                r={isActive ? 6 : isLast ? 5 : 3.5}
              />
            </g>
          );
        })}

        {last && (
          <text x={last.x - 10} y={last.y - 12} textAnchor="end" className="contests-view__callout">
            {last.value}
          </text>
        )}
        {labels[0] && (
          <text x={PAD_X} y={GRAPH_HEIGHT - 8} className="contests-view__axis-label">{labels[0]}</text>
        )}
        {labels[1] && (
          <text x={GRAPH_WIDTH - PAD_X} y={GRAPH_HEIGHT - 8} textAnchor="end" className="contests-view__axis-label">
            {labels[1]}
          </text>
        )}
      </svg>
    </section>
  );
}

export default function ContestsWindow({ onNavigate }) {
  const stats = [
    { key: 'contests', label: 'contests attended', value: contest.contestsAttended, icon: 'calendar' },
    { key: 'solved', label: 'problems solved', value: contest.problemsSolved, icon: 'code' },
    { key: 'active', label: 'active days', value: contest.activeDaysThisYear, icon: 'activity' },
    { key: 'streak', label: 'longest streak', value: `${contest.longestStreakDays} days`, icon: 'zap' },
  ];
  const difficultyRows = [
    { key: 'easy', label: 'Easy', value: contest.difficulty.easy },
    { key: 'medium', label: 'Medium', value: contest.difficulty.medium },
    { key: 'hard', label: 'Hard', value: contest.difficulty.hard },
  ];
  const total = contest.problemsSolved || difficultyRows.reduce((sum, row) => sum + row.value, 0);

  return (
    <div className="contests-view">
      <section className="contests-view__hero">
        <div className="contests-view__hero-main">
          <p className="contests-view__eyebrow">LEETCODE · CONTEST PROFILE</p>
          <div className="contests-view__rating-row">
            <span className="contests-view__rating">{contest.rating}</span>
            {contest.rising && <span className="contests-view__rising">▲ rising</span>}
          </div>
          <div className="contests-view__pills">
            <span className="contests-view__pill contests-view__pill--gold">
              Top {contest.topPercent}% globally
            </span>
            <span className="contests-view__pill">
              Rank {formatNumber(contest.globalRank)} / {formatNumber(contest.totalParticipants)}
            </span>
          </div>
        </div>
        <a
          className="contests-view__profile-link"
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
        >
          View LeetCode ↗
        </a>
      </section>

      <RatingGraph />

      <div className="contests-view__stats">
        {stats.map((stat) => (
          <div className="contests-view__stat" key={stat.key}>
            <span className={`contests-view__stat-icon contests-view__stat-icon--${stat.key}`}>
              <StatIcon kind={stat.icon} />
            </span>
            <div className="contests-view__stat-text">
              <p className="contests-view__stat-value">{stat.value}</p>
              <p className="contests-view__stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="contests-view__card">
        <div className="contests-view__card-head">
          <h2>Difficulty breakdown</h2>
          <span>{formatNumber(contest.problemsSolved)} total</span>
        </div>
        <div className="contests-view__difficulty-list">
          {difficultyRows.map((row) => {
            const percent = total ? (row.value / total) * 100 : 0;
            return (
              <div className="contests-view__difficulty" key={row.key}>
                <div className="contests-view__difficulty-head">
                  <span className={`contests-view__difficulty-label contests-view__difficulty-label--${row.key}`}>
                    {row.label}
                  </span>
                  <span className="contests-view__difficulty-count">{row.value}</span>
                </div>
                <div
                  className="contests-view__difficulty-bar"
                  role="progressbar"
                  aria-valuenow={row.value}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-label={`${row.label} problems`}
                >
                  <span
                    className={`contests-view__difficulty-fill contests-view__difficulty-fill--${row.key}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="contests-view__difficulty-percent">
                  {percent.toFixed(1)}% {row.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="contests-view__terminal">
        <span className="contests-view__terminal-prompt">&gt;</span>
        <span>
          build passed: {contest.contestsAttended} contests | {contest.javaSolved} solved in Java | status: still climbing
        </span>
      </footer>
    </div>
  );
}
