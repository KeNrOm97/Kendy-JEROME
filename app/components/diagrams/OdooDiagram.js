import { Arrow, Box, Label, Svg } from "./vertical.js";

const LABEL =
  "Cycle de vie d'un dossier de subvention : brouillon, déposé, en instruction, puis validé ou refusé ; l'instruction peut renvoyer le dossier en brouillon quand un complément est demandé.";

export default function OdooDiagram() {
  return (
    <svg viewBox="0 0 1010 280" role="img" aria-label={LABEL} style={{width: '100%', height: 'auto', display: 'block'}}>
      <defs>
        <marker id="stO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#dde3e5" />
        </marker>
        <marker id="stoO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#2dd8b8" />
        </marker>
      </defs>
      <circle cx="16" cy="102" r="6" fill="#dde3e5" />
      <g fill="none" stroke="#dde3e5" strokeWidth="2">
        <rect x="40" y="76" width="150" height="52" rx="3" />
        <rect x="250" y="76" width="150" height="52" rx="3" />
        <rect x="460" y="76" width="170" height="52" rx="3" />
        <rect x="790" y="24" width="150" height="52" rx="3" />
        <rect x="790" y="140" width="150" height="52" rx="3" />
      </g>
      <g fontFamily="var(--font-familjen-grotesk), sans-serif" fontSize="15" fill="#dde3e5" textAnchor="middle">
        <text x="115" y="107">Brouillon</text>
        <text x="325" y="107">Déposé</text>
        <text x="545" y="107">En instruction</text>
        <text x="865" y="55">Validé</text>
        <text x="865" y="171">Refusé</text>
      </g>
      <g className="flow" stroke="#9aa3a9" strokeWidth="1.7" fill="none" markerEnd="url(#stO)">
        <path d="M22 102 H36" />
        <path d="M190 102 H246" />
        <path d="M400 102 H456" />
        <path d="M630 90 H710 V50 H786" />
        <path d="M630 114 H710 V166 H786" />
      </g>
      <path className="flow" d="M545 128 V236 H115 V132" stroke="#2dd8b8" strokeWidth="2" fill="none" markerEnd="url(#stoO)" />
      <g fontFamily="var(--font-fragment-mono), monospace" fontSize="12" fill="#dde3e5" textAnchor="middle">
        <text x="218" y="66">pièces complètes</text>
        <text x="428" y="66">prise en charge</text>
        <text x="710" y="42">décision favorable</text>
        <text x="710" y="186">décision défavorable</text>
        <text x="330" y="230" fill="#2dd8b8">complément demandé</text>
      </g>
      <g fill="none" stroke="#dde3e5" strokeWidth="2">
        <circle cx="976" cy="50" r="7" />
        <circle cx="976" cy="166" r="7" />
      </g>
      <g fill="#dde3e5">
        <circle cx="976" cy="50" r="3.5" />
        <circle cx="976" cy="166" r="3.5" />
      </g>
    </svg>
  );
}

OdooDiagram.Vertical = function OdooDiagramVertical() {
  const id = "v-odoo";
  return (
    <Svg id={id} height={352} label={LABEL}>
      <circle cx="130" cy="8" r="6" fill="#dde3e5" />
      <Arrow id={id} d="M130 14 V30" />
      <Box x={60} y={32} w={140} title="Brouillon" />
      <Arrow id={id} d="M130 64 V100" />
      <Label x={140} y={87}>pièces complètes</Label>
      <Box x={60} y={102} w={140} title="Déposé" />
      <Arrow id={id} d="M130 134 V170" />
      <Label x={140} y={157}>prise en charge</Label>
      <Box x={60} y={172} w={140} title="En instruction" />

      <Arrow id={id} d="M200 188 H272 V48 H204" tone="teal" />
      <g transform="translate(290,118) rotate(-90)">
        <Label x={0} y={0} anchor="middle" tone="teal">complément demandé</Label>
      </g>

      <Arrow id={id} d="M100 204 V232 H72 V290" />
      <Arrow id={id} d="M160 204 V232 H228 V290" />
      <Label x={72} y={255} anchor="middle">décision</Label>
      <Label x={72} y={272} anchor="middle">favorable</Label>
      <Label x={228} y={255} anchor="middle">décision</Label>
      <Label x={228} y={272} anchor="middle">défavorable</Label>
      <Box x={12} y={292} w={120} title="Validé" />
      <Box x={168} y={292} w={120} title="Refusé" />
      {[72, 228].map((x) => (
        <g key={x}>
          <circle cx={x} cy="340" r="7" fill="none" stroke="#dde3e5" strokeWidth="2" />
          <circle cx={x} cy="340" r="3.5" fill="#dde3e5" />
        </g>
      ))}
    </Svg>
  );
};
