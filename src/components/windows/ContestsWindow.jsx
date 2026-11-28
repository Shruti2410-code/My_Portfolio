import contest from '../../data/contest';

function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value);
}

function getGraphValues() {
  if (Array.isArray(contest.history) && contest.history.every((value) => typeof value === 'number')) {
    const min = Math.min(...contest.history);
    const max = Math.max(...contest.history);
    const range = max - min || 1;
    return contest.history.map((value) => (value - min) / range);
  }
  if (Array.isArray(contest.historyShape)) return contest.historyShape;
  return [0, 1];
}

function RatingGraph() {
  const values = getGraphValues();
  const width = 640;
  const height = 180;
  const padX = 24;
  const padTop = 20;
  const padBottom = 28;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;
  const points = values.map((value, index) => {
    const x = padX + (index / Math.max(values.length - 1, 1)) * innerW;
    const y = padTop + (1 - value) * innerH;
    return { x, y };
  });
  const polyline = points.map((point) => `${point.x},${point.y}`).join(' ');
  const last = points[points.length - 1];
  const labels = contest.historyLabels ?? ['Mar 2026', 'Nov 2026'];

  return (
    <div className="contests-graph">
      <svg className="contests-graph__svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="LeetCode rating history graph">
        <polyline
          className="contests-graph__line"
          points={polyline}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((point, index) => (
          <circle
            key={`${point.x}-${point.y}`}
            cx={point.x}
            cy={point.y}
            r={index === points.length - 1 ? 5 : 3}
            fill={index === points.length - 1 ? 'var(--string)' : 'var(--bg-panel)'}
            stroke={index === points.length - 1 ? 'var(--string)' : 'var(--accent)'}
            strokeWidth="2"
          />
        ))}
        {last && (
          <text x={last.x - 8} y={last.y - 12} textAnchor="end" fill="var(--white)" fontSize="12" fontFamily="var(--font-mono)">
            {contest.rating}
          </text>
        )}
        <text x={padX} y={height - 6} fill="var(--text-dim)" fontSize="11" fontFamily="var(--font-mono)">
          {labels[0]}
        </text>
        <text x={width - padX} y={height - 6} textAnchor="end" fill="var(--text-dim)" fontSize="11" fontFamily="var(--font-mono)">
          {labels[1]}
        </text>
      </svg>
    </div>
  );
}

export default function ContestsWindow() {
  return (
    <div className="contests-window">
      <div className="contests-window__hero">
        <div className="contests-window__rating-row">
          <p className="contests-window__rating">{contest.rating}</p>
          {contest.rising && <span className="contests-window__rising">rising</span>}
        </div>
        <p className="contests-window__meta">Top {contest.topPercent}% of LeetCode contest participants</p>
        <p className="contests-window__meta">
          Global rank {formatNumber(contest.globalRank)} of {formatNumber(contest.totalParticipants)}
        </p>
      </div>

      <RatingGraph />

      <div className="contests-window__stats">
        <div className="contests-stat">
          <p className="contests-stat__value">{contest.contestsAttended}</p>
          <p className="contests-stat__label">contests attended</p>
        </div>
        <div className="contests-stat">
          <p className="contests-stat__value">{contest.problemsSolved}</p>
          <p className="contests-stat__label">problems solved</p>
        </div>
        <div className="contests-stat">
          <p className="contests-stat__value">{contest.activeDaysThisYear}</p>
          <p className="contests-stat__label">active days this year</p>
        </div>
        <div className="contests-stat">
          <p className="contests-stat__value">{contest.longestStreakDays} days</p>
          <p className="contests-stat__label">longest streak</p>
        </div>
      </div>

      <div className="contests-window__difficulty">
        <div className="contests-difficulty">
          <span className="contests-difficulty__label">Easy</span>
          <div className="contests-difficulty__bar" aria-hidden="true">
            <div className="contests-difficulty__fill contests-difficulty__fill--easy" style={{ width: `${(contest.difficulty.easy / contest.problemsSolved) * 100}%` }} />
          </div>
          <span className="contests-difficulty__value">{contest.difficulty.easy}</span>
        </div>
        <div className="contests-difficulty">
          <span className="contests-difficulty__label">Medium</span>
          <div className="contests-difficulty__bar" aria-hidden="true">
            <div className="contests-difficulty__fill contests-difficulty__fill--medium" style={{ width: `${(contest.difficulty.medium / contest.problemsSolved) * 100}%` }} />
          </div>
          <span className="contests-difficulty__value">{contest.difficulty.medium}</span>
        </div>
        <div className="contests-difficulty">
          <span className="contests-difficulty__label">Hard</span>
          <div className="contests-difficulty__bar" aria-hidden="true">
            <div className="contests-difficulty__fill contests-difficulty__fill--hard" style={{ width: `${(contest.difficulty.hard / contest.problemsSolved) * 100}%` }} />
          </div>
          <span className="contests-difficulty__value">{contest.difficulty.hard}</span>
        </div>
      </div>

      <p className="contests-window__status">&gt; build passed: {contest.contestsAttended} contests | status: still climbing</p>
    </div>
  );
}