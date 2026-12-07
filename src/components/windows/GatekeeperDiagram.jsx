import { useId, useState } from 'react';
import { GATEKEEPER_DIAGRAM as DIAGRAM } from '../../data/site';
import { useMediaQuery } from '../../hooks/useMediaQuery';

// Two layouts share the same node data. Only one SVG is visible at a time
// (CSS swaps them at the mobile breakpoint).
const WIDE = {
  width: 720,
  height: 320,
  nodes: {
    client: { x: 34, y: 122, w: 104, h: 56 },
    gateway: { x: 250, y: 122, w: 152, h: 56 },
    management: { x: 262, y: 20, w: 140, h: 48 },
    analytics: { x: 262, y: 252, w: 140, h: 48 },
    target: { x: 560, y: 122, w: 128, h: 56 },
  },
  request: 'M 138 150 L 250 150 L 402 150 L 560 150',
  feeds: { management: 'M 332 68 L 332 122', analytics: 'M 326 178 L 332 252' },
  labels: { routes: [348, 100], events: [348, 222] },
};

const TALL = {
  width: 360,
  height: 560,
  nodes: {
    client: { x: 110, y: 16, w: 140, h: 44 },
    gateway: { x: 100, y: 160, w: 160, h: 52 },
    management: { x: 8, y: 96, w: 140, h: 48 },
    analytics: { x: 212, y: 300, w: 140, h: 48 },
    target: { x: 110, y: 462, w: 140, h: 44 },
  },
  request: 'M 180 60 L 180 160 L 180 212 L 180 462',
  feeds: { management: 'M 78 144 L 150 160', analytics: 'M 220 212 L 282 300' },
  labels: { routes: [8, 86], events: [196, 284] },
};

const NODE_IDS = DIAGRAM.nodes.map((node) => node.id);
const NODE_BY_ID = Object.fromEntries(DIAGRAM.nodes.map((node) => [node.id, node]));

function Diagram({ layout, name, markerId, showDot, activeId, onActivate, onDeactivate }) {
  return (
    <svg
      className={`gk-diagram gk-diagram--${name}`}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label={DIAGRAM.title}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path className="gk-diagram__arrow" d="M 0 0 L 10 5 L 0 10 Z" />
        </marker>
      </defs>

      {/* Solid line = the request path. Dashed lines = feeds in/out of the gateway. */}
      <path className="gk-diagram__flow" d={layout.request} markerEnd={`url(#${markerId})`} />
      <path className="gk-diagram__feed" d={layout.feeds.management} markerEnd={`url(#${markerId})`} />
      <path className="gk-diagram__feed" d={layout.feeds.analytics} markerEnd={`url(#${markerId})`} />
      <text className="gk-diagram__label" x={layout.labels.routes[0]} y={layout.labels.routes[1]}>
        {DIAGRAM.labels.routes}
      </text>
      <text className="gk-diagram__label" x={layout.labels.events[0]} y={layout.labels.events[1]}>
        {DIAGRAM.labels.events}
      </text>

      {/* Reduced motion removes the dot; the arrows above still show the direction. */}
      {showDot && (
        <circle className="gk-diagram__dot" r="5">
          <animateMotion dur="3.6s" repeatCount="indefinite" path={layout.request} />
        </circle>
      )}

      {NODE_IDS.map((id) => {
        const node = NODE_BY_ID[id];
        const box = layout.nodes[id];
        return (
          <g
            key={id}
            className={`gk-diagram__node gk-diagram__node--${node.kind}${activeId === id ? ' is-active' : ''}`}
            tabIndex={0}
            aria-label={`${node.label}: ${node.description}`}
            onMouseEnter={() => onActivate(id)}
            onMouseLeave={onDeactivate}
            onFocus={() => onActivate(id)}
            onBlur={onDeactivate}
          >
            <title>{`${node.label}: ${node.description}`}</title>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" />
            <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 4} textAnchor="middle">
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function GatekeeperDiagram() {
  const [activeId, setActiveId] = useState(null);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const markerId = `gk-arrow-${useId().replace(/:/g, '')}`;
  const active = activeId ? NODE_BY_ID[activeId] : null;

  return (
    <section className="gk-diagram__frame" aria-label={DIAGRAM.title}>
      <h4 className="gk-diagram__title">{DIAGRAM.title}</h4>
      <Diagram
        layout={WIDE}
        name="wide"
        markerId={`${markerId}-wide`}
        showDot={!reducedMotion}
        activeId={activeId}
        onActivate={setActiveId}
        onDeactivate={() => setActiveId(null)}
      />
      <Diagram
        layout={TALL}
        name="tall"
        markerId={`${markerId}-tall`}
        showDot={!reducedMotion}
        activeId={activeId}
        onActivate={setActiveId}
        onDeactivate={() => setActiveId(null)}
      />
      <p className="gk-diagram__caption" aria-live="polite">
        {active ? `${active.label}: ${active.description}` : DIAGRAM.hint}
      </p>
    </section>
  );
}
