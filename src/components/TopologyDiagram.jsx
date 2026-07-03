export default function TopologyDiagram() {
  const node = (x, y, w, h, label, sub, variant = 'default') => ({ x, y, w, h, label, sub, variant });

  const nodes = [
    node(10, 168, 108, 56, 'CLIENT', 'web / mobile'),
    node(196, 168, 130, 56, 'API GATEWAY', 'routing'),
    node(400, 40, 128, 52, 'USER SVC', 'JWT · RBAC'),
    node(400, 168, 128, 52, 'ORDER SVC', 'Spring Boot'),
    node(400, 296, 128, 52, 'PRODUCT SVC', 'Spring Boot'),
    node(608, 168, 116, 88, 'KAFKA', 'topics · DLT', 'kafka'),
    node(786, 100, 128, 52, 'INVENTORY', 'pessimistic lock'),
    node(786, 236, 128, 52, 'PAYMENT', 'saga compensate'),
  ];

  const paths = [
    { d: 'M118,196 L196,196', dur: '2.6s' },
    { d: 'M326,190 C360,190 360,66 400,66', dur: '3.1s' },
    { d: 'M326,196 L400,196', dur: '2.3s' },
    { d: 'M326,202 C360,202 360,322 400,322', dur: '3.4s' },
    { d: 'M528,196 L608,205', dur: '2.1s' },
    { d: 'M724,196 C750,196 750,126 786,126', dur: '2.4s' },
    { d: 'M724,212 C750,212 750,262 786,262', dur: '2.9s' },
  ];

  return (
    <div className="topo-wrap">
      <svg viewBox="0 0 940 400" className="topo-svg" role="img" aria-label="Event-driven microservices architecture diagram">
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill="none" stroke="var(--border)" strokeWidth="1.5" />
        ))}

        {paths.map((p, i) => (
          <circle key={`dot-${i}`} r="3.2" fill="var(--accent)">
            <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={p.dur} repeatCount="indefinite" />
          </circle>
        ))}

        {nodes.map((n, i) => (
          <g key={i}>
            <rect
              x={n.x} y={n.y} width={n.w} height={n.h} rx="6"
              fill={n.variant === 'kafka' ? 'var(--amber-soft)' : 'var(--bg-panel-raised)'}
              stroke={n.variant === 'kafka' ? 'var(--amber)' : 'var(--border)'}
              strokeWidth="1.3"
            />
            <text x={n.x + n.w / 2} y={n.y + n.h / 2 - 4} textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace" fontSize="12.5" fontWeight="700"
              fill={n.variant === 'kafka' ? 'var(--amber)' : 'var(--text-primary)'}>
              {n.label}
            </text>
            <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 14} textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace" fontSize="9.5"
              fill="var(--text-dim)">
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
