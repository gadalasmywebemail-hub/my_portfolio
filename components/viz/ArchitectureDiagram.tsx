"use client";

/**
 * Animated request-lifecycle blueprint. Pure SVG: glowing nodes wired into
 * a data-bus, with packets streaming along each wire via CSS offset-path.
 * Forward (cyan) = request, return (magenta) = response.
 */

const CYAN = "#2de2e6";
const MAGENTA = "#ff3df0";
const VIOLET = "#9d5cff";

function Packets({
  d,
  color,
  reverse = false,
  count = 3,
  dur = 3.2,
  r = 3,
}: {
  d: string;
  color: string;
  reverse?: boolean;
  count?: number;
  dur?: number;
  r?: number;
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          r={r}
          fill={color}
          style={{
            offsetPath: `path("${d}")`,
            offsetRotate: "0deg",
            animation: `${reverse ? "flow-rev" : "flow"} ${dur}s linear infinite`,
            animationDelay: `${(dur / count) * i}s`,
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
      ))}
    </>
  );
}

function Wire({ fwd, rev }: { fwd: string; rev: string }) {
  return (
    <g>
      <path d={fwd} fill="none" stroke="rgba(45,226,230,0.18)" strokeWidth={1.5} />
      <path d={rev} fill="none" stroke="rgba(255,61,240,0.16)" strokeWidth={1.5} />
      <Packets d={fwd} color={CYAN} />
      <Packets d={rev} color={MAGENTA} reverse dur={3.8} />
    </g>
  );
}

function Node({
  x,
  y,
  w,
  h,
  tag,
  title,
  sub,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tag: string;
  title: string;
  sub: string;
  color: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill="rgba(10,14,30,0.82)"
        stroke={color}
        strokeOpacity={0.55}
        strokeWidth={1.25}
        style={{ filter: `drop-shadow(0 0 14px ${color}30)` }}
      />
      <rect x={x} y={y} width={4} height={h} rx={2} fill={color} />
      <text x={x + 18} y={y + 24} fill={color} fontSize={9} letterSpacing={2} fontFamily="var(--font-mono)">
        {tag}
      </text>
      <text x={x + 18} y={y + 46} fill="#fff" fontSize={16} fontWeight={700} fontFamily="var(--font-display)">
        {title}
      </text>
      <text x={x + 18} y={y + 66} fill="rgba(255,255,255,0.45)" fontSize={11} fontFamily="var(--font-mono)">
        {sub}
      </text>
    </g>
  );
}

export function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 1000 360"
      className="w-full"
      role="img"
      aria-label="Animated diagram of a request lifecycle through an API I build: client to gateway to Spring Boot service, with JWT/OAuth authentication and database persistence, hosted on AWS."
    >
      {/* AWS boundary */}
      <rect
        x={438}
        y={14}
        width={500}
        height={332}
        rx={18}
        fill="rgba(157,92,255,0.04)"
        stroke="rgba(157,92,255,0.35)"
        strokeWidth={1.25}
        strokeDasharray="6 7"
      />
      <text x={458} y={40} fill={VIOLET} fontSize={10} letterSpacing={3} fontFamily="var(--font-mono)">
        ☁ AWS CLOUD · EC2 / ECS / VPC
      </text>

      {/* Wires (drawn under nodes) */}
      {/* Client → Gateway */}
      <Wire fwd="M185,205 L255,205" rev="M255,215 L185,215" />
      {/* Gateway → Core */}
      <Wire fwd="M405,205 L470,205" rev="M470,215 L405,215" />
      {/* Core → Auth (vertical) */}
      <Wire fwd="M555,168 L555,120" rev="M565,120 L565,168" />
      {/* Core → Databases */}
      <Wire fwd="M640,205 L735,205" rev="M735,215 L640,215" />

      {/* Nodes */}
      <Node x={35} y={176} w={150} h={84} tag="ENTRYPOINT" title="Client" sub="Web · Mobile" color={CYAN} />
      <Node x={255} y={176} w={150} h={84} tag="EDGE" title="API Gateway" sub="Routing · Rate-limit" color={CYAN} />
      <Node x={470} y={168} w={170} h={100} tag="CORE" title="Spring Boot" sub="REST Services" color={VIOLET} />
      <Node x={470} y={44} w={170} h={84} tag="SECURITY" title="Auth Layer" sub="JWT · OAuth 2.0" color={MAGENTA} />
      <Node x={735} y={170} w={170} h={96} tag="PERSISTENCE" title="Data Layer" sub="PostgreSQL · MySQL · Redis" color={CYAN} />

      {/* legend */}
      <g fontFamily="var(--font-mono)" fontSize={10}>
        <circle cx={44} cy={324} r={3} fill={CYAN} />
        <text x={54} y={328} fill="rgba(255,255,255,0.5)">request</text>
        <circle cx={140} cy={324} r={3} fill={MAGENTA} />
        <text x={150} y={328} fill="rgba(255,255,255,0.5)">response</text>
      </g>
    </svg>
  );
}
