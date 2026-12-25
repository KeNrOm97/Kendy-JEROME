// Briques des schémas verticaux (petits écrans) : 300 unités de large, texte de 12,5 au minimum.
export const sans = "var(--font-familjen-grotesk), sans-serif";
export const mono = "var(--font-fragment-mono), monospace";

const COLORS = { grey: "#c7ccce", teal: "#2dd8b8", orange: "#ffb454" };

export function Svg({ id, height, label, children }) {
  return (
    <svg viewBox={`0 0 300 ${height}`} role="img" aria-label={label} textRendering="geometricPrecision" style={{width: '100%', height: 'auto', display: 'block'}}>
      <defs>
        {Object.entries(COLORS).map(([name, color]) => (
          <marker key={name} id={`${id}-${name}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={color} />
          </marker>
        ))}
      </defs>
      {children}
    </svg>
  );
}

export function Box({ x = 20, y, w = 260, title, lines = [], teal, dashed }) {
  const cx = x + w / 2;
  return (
    <g textAnchor="middle">
      <rect x={x} y={y} width={w} height={32 + lines.length * 17} fill="none" stroke={teal ? COLORS.teal : "#dde3e5"} strokeWidth="2" strokeDasharray={dashed ? "5 4" : undefined} />
      <text x={cx} y={y + 21} fontFamily={sans} fontSize="14" fill={teal ? COLORS.teal : "#dde3e5"}>{title}</text>
      {lines.map((line, i) => (
        <text key={line} x={cx} y={y + 39 + i * 17} fontFamily={mono} fontSize="12.5" fill="#8a949d">{line}</text>
      ))}
    </g>
  );
}

export function Arrow({ id, d, tone = "grey", slow }) {
  return <path className={slow ? "flow-slow" : "flow"} d={d} fill="none" stroke={COLORS[tone]} strokeWidth="1.7" markerEnd={`url(#${id}-${tone})`} />;
}

export function Label({ x, y, tone, anchor = "start", children }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={mono} fontSize="12.5" fill={tone ? COLORS[tone] : "#dde3e5"}>
      {children}
    </text>
  );
}

// Étapes empilées, reliées par des flèches nommées.
export function Chain({ id, label, steps }) {
  const heights = steps.map((step) => 32 + (step.lines?.length ?? 0) * 17);
  const items = steps.map((step, i) => {
    const top = 2 + heights.slice(0, i).reduce((sum, h) => sum + h + 36, 0);
    return { ...step, top, bottom: top + heights[i] };
  });
  return (
    <Svg id={id} height={items.at(-1).bottom + 2} label={label}>
      {items.map((step) => (
        <g key={step.title}>
          <Box y={step.top} title={step.title} lines={step.lines} teal={step.teal} dashed={step.dashed} />
          {step.next && (
            <>
              <Arrow id={id} d={`M150 ${step.bottom} V${step.bottom + 32}`} tone={step.teal && step.dashed ? "teal" : "grey"} />
              <Label x={162} y={step.bottom + 22}>{step.next}</Label>
            </>
          )}
        </g>
      ))}
    </Svg>
  );
}
