import { Arrow, Svg, mono, sans } from "./vertical.js";

const LABEL =
  "Déroulé d'un appel : l'appelant joint Asterisk, qui lance le script Python AGI ; le script lit le dossier dans Cassandra, fait jouer l'annonce, reçoit la touche DTMF, écrit la trace d'appel et renvoie la destination de routage à Asterisk, qui met l'appelant en relation.";

export default function SviDiagram() {
  return (
    <svg viewBox="0 0 1000 470" role="img" aria-label={LABEL} style={{width: '100%', height: 'auto', display: 'block'}}>
      <defs>
        <marker id="sqA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#c7ccce" />
        </marker>
        <marker id="sqoA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#2dd8b8" />
        </marker>
      </defs>
      <g fill="none" stroke="#dde3e5" strokeWidth="2">
        <rect x="15" y="8" width="170" height="40" />
        <rect x="275" y="8" width="170" height="40" />
        <rect x="555" y="8" width="170" height="40" />
        <rect x="815" y="8" width="170" height="40" />
      </g>
      <g fontFamily="var(--font-familjen-grotesk), sans-serif" fontSize="14" fill="#dde3e5" textAnchor="middle">
        <text x="100" y="33">Appelant</text>
        <text x="360" y="33">Asterisk 18</text>
        <text x="640" y="33">Script Python AGI</text>
        <text x="900" y="33">Cassandra</text>
      </g>
      <g stroke="#2b3137" strokeWidth="1.4" strokeDasharray="4 5">
        <path d="M100 48 V452" />
        <path d="M360 48 V452" />
        <path d="M640 48 V452" />
        <path d="M900 48 V452" />
      </g>
      <g className="flow" stroke="#9aa3a9" strokeWidth="1.6" fill="none" markerEnd="url(#sqA)">
        <path d="M100 90 H356" style={{animationDelay: '0s'}} />
        <path d="M360 122 H636" style={{animationDelay: '.2s'}} />
        <path d="M640 154 H896" style={{animationDelay: '.4s'}} />
        <path d="M640 218 H364" style={{animationDelay: '.6s'}} />
        <path d="M360 250 H104" style={{animationDelay: '.8s'}} />
        <path d="M100 282 H356" style={{animationDelay: '1s'}} />
        <path d="M360 314 H636" style={{animationDelay: '1.2s'}} />
        <path d="M640 346 H896" style={{animationDelay: '1.4s'}} />
        <path d="M360 442 H104" style={{animationDelay: '1.8s'}} />
      </g>
      <path className="flow" d="M900 186 H644" stroke="#9aa3a9" strokeWidth="1.6" fill="none" markerEnd="url(#sqA)" style={{animationDelay: '.5s'}} />
      <path className="flow" d="M640 394 H364" stroke="#2dd8b8" strokeWidth="2.2" fill="none" markerEnd="url(#sqoA)" style={{animationDelay: '1.6s'}} />
      <g fontFamily="var(--font-fragment-mono), monospace" fontSize="12" fill="#dde3e5" textAnchor="middle">
        <text x="228" y="84">appel entrant</text>
        <text x="498" y="116">lancement du script (AGI)</text>
        <text x="768" y="148">lecture CQL du dossier</text>
        <text x="772" y="180" fill="#7c8790">données client</text>
        <text x="502" y="212">annonce et menu à jouer</text>
        <text x="232" y="244">message vocal</text>
        <text x="228" y="276">saisie DTMF</text>
        <text x="498" y="308">touche transmise</text>
        <text x="768" y="340">écriture de la trace d'appel</text>
        <text x="502" y="388" fill="#2dd8b8">destination de routage</text>
        <text x="232" y="436">mise en relation</text>
      </g>
      <g fontFamily="var(--font-fragment-mono), monospace" fontSize="12" fill="#7c8790" textAnchor="middle">
        <text x="502" y="412">décidée à l'exécution, pas dans le dialplan</text>
      </g>
    </svg>
  );
}

SviDiagram.Vertical = function SviDiagramVertical() {
  const id = "v-svi";
  // Colonnes : appelant 34, Asterisk 108, script 184, Cassandra 263.
  const messages = [
    { text: "appel entrant", from: 34, to: 108 },
    { text: "lancement du script (AGI)", from: 108, to: 184 },
    { text: "lecture CQL du dossier", from: 184, to: 263 },
    { text: "données client", from: 263, to: 184, color: "#8a949d" },
    { text: "annonce et menu à jouer", from: 184, to: 108 },
    { text: "message vocal", from: 108, to: 34 },
    { text: "saisie DTMF", from: 34, to: 108 },
    { text: "touche transmise", from: 108, to: 184 },
    { text: "écriture de la trace d'appel", from: 184, to: 263 },
    { text: "destination de routage", from: 184, to: 108, tone: "teal", color: "#2dd8b8" },
    { text: "mise en relation", from: 108, to: 34 },
  ];
  // Centre le texte sur sa flèche sans le laisser sortir du dessin.
  const center = (m) => {
    const half = m.text.length * 3.9;
    return Math.min(Math.max((m.from + m.to) / 2, half + 2), 298 - half);
  };
  return (
    <Svg id={id} height={522} label={LABEL}>
      <g textAnchor="middle" fontFamily={sans} fontSize="12.5" fill="#dde3e5">
        {[["Appelant"], ["Asterisk", "18"], ["Script", "Python AGI"], ["Cassandra"]].map((lines, i) => {
          const x = [34, 108, 184, 263][i];
          const w = [64, 62, 76, 72][i];
          return (
            <g key={lines[0]}>
              <rect x={x - w / 2} y="2" width={w} height="42" fill="none" stroke="#dde3e5" strokeWidth="2" />
              {lines.map((line, j) => (
                <text key={line} x={x} y={(lines.length === 1 ? 28 : 20) + j * 16}>{line}</text>
              ))}
              <path d={`M${x} 44 V492`} stroke="#2b3137" strokeWidth="1.4" strokeDasharray="4 5" />
            </g>
          );
        })}
      </g>
      {messages.map((m, i) => {
        const y = 82 + i * 40;
        const end = m.to > m.from ? m.to - 3 : m.to + 3;
        return (
          <g key={m.text}>
            <text x={center(m)} y={y - 9} textAnchor="middle" fontFamily={mono} fontSize="12.5" fill={m.color || "#dde3e5"} stroke="#101317" strokeWidth="5" paintOrder="stroke">
              {m.text}
            </text>
            <Arrow id={id} d={`M${m.from} ${y} H${end}`} tone={m.tone} />
          </g>
        );
      })}
      <g textAnchor="middle" fontFamily={mono} fontSize="12.5" fill="#8a949d">
        <text x="150" y="507">routage décidé à l'exécution,</text>
        <text x="150" y="519">pas dans le dialplan</text>
      </g>
    </Svg>
  );
};
