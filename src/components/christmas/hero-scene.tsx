import { CHRISTMAS_THEME_ENABLED } from "@/content/christmas";
import { cn } from "@/lib/cn";

import styles from "./christmas.module.css";

/*
 * Composição de Natal do hero, em camadas sobre o vídeo (que continua tocando normalmente):
 * neve fina atrás do texto, guirlandas nos cantos de cima e, no desktop, uma árvore montada com
 * peças (discos de freio, engrenagens, pistões, molas e filtros) com luzes e presentes, no espaço
 * livre à direita do título. Tudo é SVG/CSS desenhado aqui: sem imagens nem bibliotecas.
 */
export function ChristmasHeroScene() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <>
      <Snow />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <CornerGarland className="absolute top-0 left-0 w-24 sm:w-40 lg:w-56" />
        <CornerGarland className="absolute top-0 right-0 w-24 -scale-x-100 sm:w-40 lg:w-56" />
        {/* Só a partir de 1280px: no espaço à direita do título, sem encostar no texto. */}
        <PartsTree className="absolute right-6 bottom-0 hidden w-56 min-[1340px]:w-68 min-[1536px]:w-80 min-[1800px]:right-[6%] min-[1800px]:w-96 xl:block" />
      </div>
    </>
  );
}

/* ---------- Neve ---------- */

// Posições fixas (sem aleatoriedade no render): left %, tamanho px, duração s, atraso s, deriva px.
const FLAKES = [
  [4, 3, 13, 0, 18],
  [11, 2, 16, 4, -12],
  [17, 4, 12, 7, 10],
  [24, 2, 17, 2, -16],
  [31, 3, 14, 9, 14],
  [38, 2, 18, 5, -10],
  [45, 3, 13, 11, 12],
  [52, 2, 16, 1, -14],
  [59, 4, 15, 6, 16],
  [66, 2, 17, 10, -12],
  [72, 3, 12, 3, 10],
  [78, 2, 16, 8, -18],
  [84, 3, 14, 0, 12],
  [90, 2, 18, 6, -10],
  [96, 3, 13, 12, 14],
  [8, 2, 19, 13, 8],
  [48, 2, 20, 15, -8],
  [70, 2, 19, 14, 8],
] as const;

/** Neve muito leve, atrás do texto do hero. No celular, metade dos flocos. */
function Snow() {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-[5] overflow-hidden",
        styles.snowLayer,
      )}
    >
      {FLAKES.map(([left, size, duration, delay, drift], i) => (
        <span
          key={i}
          className={cn(styles.flake, i % 2 === 1 && "max-sm:hidden")}
          style={
            {
              left: `${left}%`,
              width: size,
              height: size,
              "--duration": `${duration}s`,
              "--delay": `-${delay}s`,
              "--drift": `${drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ---------- Guirlanda de canto ---------- */

const NEEDLE_GREENS = ["#1d6b3c", "#2a8a50", "#17552f"];

/**
 * Galho de pinheiro no canto, com lâmpadas e bolas penduradas. `className` deve posicionar o
 * bloco (absolute): as camadas de luz se apoiam nele.
 */
function CornerGarland({ className }: { className?: string }) {
  // Agulhas em tufos ao longo do galho de cima (que cai em arco) e do que desce pela lateral.
  // Um <path> por tom de verde, em vez de centenas de linhas soltas.
  const greens = ["", "", ""];
  const tuft = (x: number, y: number, k: number) => {
    for (let n = 0; n < 12; n++) {
      const a = ((n < 6 ? -80 + n * 28 : 100 + (n - 6) * 28) + ((k * 13) % 11)) * (Math.PI / 180);
      const len = 13 + ((k * 7 + n * 5) % 8);
      greens[(k + n) % 3] +=
        `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + Math.cos(a) * len).toFixed(1)} ${(y + Math.sin(a) * len).toFixed(1)}`;
    }
  };
  const branchY = (x: number) => 10 + 20 * Math.sin((Math.PI * x) / 300);
  for (let k = 0, x = 0; x <= 262; k++, x += 7) tuft(x, branchY(x), k);
  for (let k = 0, y = 22; y <= 128; k++, y += 8) tuft(9 + Math.sin(k) * 3, y, k + 50);

  const lights = [16, 48, 82, 116, 150, 184, 218, 248].map((x, i) => ({
    x,
    y: branchY(x) + 2,
    color: i % 3 === 1 ? "#ff5a5f" : "#ffe08a",
  }));

  return (
    <div className={className}>
      <svg viewBox="0 0 270 160" className="block h-auto w-full" aria-hidden>
        <defs>
          <radialGradient id="xmas-ball-red" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#ff8a8c" />
            <stop offset="0.45" stopColor="#db1d21" />
            <stop offset="1" stopColor="#7a0d10" />
          </radialGradient>
          <radialGradient id="xmas-ball-silver" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#c9ced4" />
            <stop offset="1" stopColor="#6b737c" />
          </radialGradient>
          <radialGradient id="xmas-ball-gold" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#fff1c1" />
            <stop offset="0.5" stopColor="#e2b23f" />
            <stop offset="1" stopColor="#8a6212" />
          </radialGradient>
        </defs>
        <g fill="none" strokeWidth={2.6} strokeLinecap="round">
          {greens.map((d, i) => (
            <path key={i} d={d} stroke={NEEDLE_GREENS[i]} />
          ))}
        </g>
        {[
          { x: 58, len: 30, r: 12, fill: "url(#xmas-ball-red)" },
          { x: 128, len: 16, r: 9, fill: "url(#xmas-ball-gold)" },
          { x: 26, len: 62, r: 10, fill: "url(#xmas-ball-silver)" },
          { x: 196, len: 22, r: 10, fill: "url(#xmas-ball-red)" },
        ].map((b, i) => (
          <g key={i}>
            <line
              x1={b.x}
              y1={branchY(b.x)}
              x2={b.x}
              y2={branchY(b.x) + b.len}
              stroke="#c9a24a"
              strokeWidth={1}
            />
            <rect
              x={b.x - 3}
              y={branchY(b.x) + b.len - 2}
              width={6}
              height={4}
              rx={1}
              fill="#c9a24a"
            />
            <circle cx={b.x} cy={branchY(b.x) + b.len + 2 + b.r} r={b.r} fill={b.fill} />
          </g>
        ))}
      </svg>
      <LightLayers viewBox="0 0 270 160" lights={lights} glow={6} dot={2.4} />
    </div>
  );
}

/**
 * Lâmpadas em três camadas <svg> próprias, que piscam fora de fase. A animação fica no elemento
 * inteiro (opacidade), que o navegador compõe sem redesenhar: o SVG grande da árvore ou da
 * guirlanda não é repintado a cada quadro.
 */
function LightLayers({
  viewBox,
  lights,
  glow,
  dot,
}: {
  viewBox: string;
  lights: { x: number; y: number; color: string; core?: string }[];
  glow: number;
  dot: number;
}) {
  return [0, 1, 2].map((layer) => (
    <svg
      key={layer}
      viewBox={viewBox}
      aria-hidden
      className={cn("absolute inset-0 size-full", styles.twinkle)}
      style={{ "--delay": `${layer * 0.87}s` } as React.CSSProperties}
    >
      {lights
        .filter((_, i) => i % 3 === layer)
        .map((l, i) => (
          <g key={i}>
            <circle cx={l.x} cy={l.y} r={glow} fill={l.color} opacity={0.32} />
            <circle cx={l.x} cy={l.y} r={dot} fill={l.core ?? l.color} />
          </g>
        ))}
    </svg>
  ));
}

/* ---------- Árvore de peças ---------- */

const APEX = 58;
const BASE = 330;
const halfWidth = (y: number) => ((y - APEX) / (BASE - APEX)) * 128;

type PartKind = "disc" | "gear" | "piston" | "spring" | "filter" | "ball";
const SEQUENCE: PartKind[] = ["disc", "gear", "ball", "piston", "filter", "gear", "spring", "disc"];

// Peças em fileiras cerradas dentro do triângulo, encostando umas nas outras; menores no topo.
const PARTS = (() => {
  const out: { kind: PartKind; x: number; y: number; s: number; rot: number }[] = [];
  let i = 0;
  for (let row = 0, y = 84; y <= 318; row++, y += 21) {
    const hw = halfWidth(y) - 8;
    const n = Math.max(1, Math.round((hw * 2) / 23) + 1);
    for (let k = 0; k < n; k++) {
      const x = n === 1 ? 150 : 150 - hw + ((2 * hw) / (n - 1)) * k;
      out.push({
        kind: SEQUENCE[(i * 5 + row * 3) % SEQUENCE.length]!,
        x: x + (row % 2 ? 3 : -3),
        y: y + (k % 2 ? 4 : -2),
        s: 22 + row * 1.1,
        rot: ((i * 47) % 70) - 35,
      });
      i++;
    }
  }
  return out;
})();

// Cordões de luz cruzando a árvore em diagonal, com uma leve barriga.
const LIGHTS = (() => {
  const out: { x: number; y: number; color: string; core: string }[] = [];
  [92, 140, 190, 240, 288].forEach((y0, line) => {
    const y1 = y0 + 34;
    const x0 = 150 - halfWidth(y0) + 4;
    const x1 = 150 + halfWidth(y1) - 4;
    const steps = Math.max(4, Math.round((x1 - x0) / 15));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      out.push({
        x: x0 + (x1 - x0) * t,
        y: y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 8,
        ...((s + line) % 4 !== 0
          ? { color: "#ffd36b", core: "#ffe39a" }
          : { color: "#fff4d6", core: "#ffffff" }),
      });
    }
  });
  return out;
})();

function gearPath(r: number, teeth: number) {
  const pts: string[] = [];
  const inner = r * 0.8;
  for (let t = 0; t < teeth; t++) {
    const a = (t / teeth) * Math.PI * 2;
    const w = (Math.PI * 2) / teeth / 4;
    for (const [ang, rad] of [
      [a - w * 1.5, inner],
      [a - w * 0.7, r],
      [a + w * 0.7, r],
      [a + w * 1.5, inner],
    ] as const) {
      pts.push(`${(Math.cos(ang) * rad).toFixed(2)},${(Math.sin(ang) * rad).toFixed(2)}`);
    }
  }
  return `M${pts.join("L")}Z`;
}

function Part({ kind, s }: { kind: PartKind; s: number }) {
  const r = s / 2;
  switch (kind) {
    case "disc":
      return (
        <g>
          <circle r={r} fill="url(#xmas-metal)" stroke="#5b6470" strokeWidth={0.6} />
          {Array.from({ length: 8 }, (_, k) => {
            const a = (k / 8) * Math.PI * 2;
            return (
              <circle
                key={k}
                cx={Math.cos(a) * r * 0.72}
                cy={Math.sin(a) * r * 0.72}
                r={r * 0.07}
                fill="#3b4148"
              />
            );
          })}
          <circle r={r * 0.46} fill="#9aa3ad" />
          <circle r={r * 0.18} fill="#2a2e33" />
        </g>
      );
    case "gear":
      return (
        <g>
          <path d={gearPath(r, 12)} fill="url(#xmas-metal)" stroke="#5b6470" strokeWidth={0.5} />
          <circle r={r * 0.35} fill="#2a2e33" />
        </g>
      );
    case "piston":
      return (
        <g>
          <rect x={-r * 0.12} y={0} width={r * 0.24} height={r * 1.1} fill="#7d858f" />
          <rect
            x={-r * 0.6}
            y={-r * 0.8}
            width={r * 1.2}
            height={r * 1.05}
            rx={r * 0.18}
            fill="url(#xmas-metal)"
          />
          <line
            x1={-r * 0.6}
            x2={r * 0.6}
            y1={-r * 0.55}
            y2={-r * 0.55}
            stroke="#4b525a"
            strokeWidth={0.8}
          />
          <line
            x1={-r * 0.6}
            x2={r * 0.6}
            y1={-r * 0.38}
            y2={-r * 0.38}
            stroke="#4b525a"
            strokeWidth={0.8}
          />
        </g>
      );
    case "spring":
      return (
        <polyline
          points={Array.from(
            { length: 9 },
            (_, k) => `${k % 2 ? r * 0.45 : -r * 0.45},${-r + (k * r * 2) / 8}`,
          ).join(" ")}
          fill="none"
          stroke="url(#xmas-metal)"
          strokeWidth={r * 0.18}
          strokeLinejoin="round"
        />
      );
    case "filter":
      return (
        <g>
          <rect
            x={-r * 0.55}
            y={-r * 0.8}
            width={r * 1.1}
            height={r * 1.6}
            rx={r * 0.15}
            fill="#db1d21"
          />
          {[-0.3, -0.1, 0.1, 0.3].map((f) => (
            <line
              key={f}
              x1={r * f}
              x2={r * f}
              y1={-r * 0.62}
              y2={r * 0.62}
              stroke="#8f1215"
              strokeWidth={0.9}
            />
          ))}
          <rect
            x={-r * 0.6}
            y={-r * 0.86}
            width={r * 1.2}
            height={r * 0.22}
            rx={1}
            fill="#c9ced4"
          />
        </g>
      );
    case "ball":
      return <circle r={r * 0.55} fill="url(#xmas-ball-tree)" />;
  }
}

function PartsTree({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 300 430" className="block h-auto w-full" aria-hidden>
        <defs>
          <linearGradient id="xmas-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f6f8" />
            <stop offset="0.45" stopColor="#a7aeb6" />
            <stop offset="0.7" stopColor="#d9dde2" />
            <stop offset="1" stopColor="#737b85" />
          </linearGradient>
          <linearGradient id="xmas-pine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f6b3d" />
            <stop offset="1" stopColor="#0f3d22" />
          </linearGradient>
          <radialGradient id="xmas-ball-tree" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#ff8a8c" />
            <stop offset="0.45" stopColor="#db1d21" />
            <stop offset="1" stopColor="#7a0d10" />
          </radialGradient>
          <radialGradient id="xmas-star-glow">
            <stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="xmas-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1c1" />
            <stop offset="0.5" stopColor="#e8b43a" />
            <stop offset="1" stopColor="#9a6d12" />
          </linearGradient>
        </defs>

        {/* Sombra no chão e pinheiro ao fundo, para as peças formarem a silhueta da árvore */}
        <ellipse cx={150} cy={421} rx={140} ry={8} fill="#000" opacity={0.4} />
        <polygon points={`150,${APEX} 64,190 236,190`} fill="url(#xmas-pine)" opacity={0.9} />
        <polygon points="150,118 42,262 258,262" fill="url(#xmas-pine)" opacity={0.9} />
        <polygon
          points={`150,180 20,${BASE + 8} 280,${BASE + 8}`}
          fill="url(#xmas-pine)"
          opacity={0.9}
        />

        {PARTS.map((p, i) => (
          <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot})`}>
            <Part kind={p.kind} s={p.s} />
          </g>
        ))}

        <circle cx={150} cy={36} r={30} fill="url(#xmas-star-glow)" />

        {/* Presentes */}
        <Gift x={34} y={356} w={70} h={64} box="#db1d21" ribbon="url(#xmas-gold)" />
        <Gift x={98} y={340} w={76} h={80} box="#f4f6f8" ribbon="#db1d21" />
        <Gift x={168} y={364} w={64} h={56} box="#b3161a" ribbon="url(#xmas-gold)" />
        <Gift x={226} y={384} w={46} h={36} box="url(#xmas-gold)" ribbon="#db1d21" />
      </svg>
      <LightLayers viewBox="0 0 300 430" lights={LIGHTS} glow={5} dot={2} />
      {/* Estrela no topo, em camada própria: pulsa sem repintar a árvore. */}
      <svg
        viewBox="0 0 300 430"
        aria-hidden
        className={cn("absolute inset-0 size-full", styles.starLayer)}
      >
        <path
          d={starPath(150, 36, 21, 9)}
          fill="url(#xmas-gold)"
          stroke="#fff1c1"
          strokeWidth={0.8}
        />
      </svg>
    </div>
  );
}

function starPath(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const r = k % 2 ? inner : outer;
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

function Gift({
  x,
  y,
  w,
  h,
  box,
  ribbon,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  box: string;
  ribbon: string;
}) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={box} />
      <rect x={x - 2} y={y} width={w + 4} height={h * 0.18} rx={2} fill={box} opacity={0.85} />
      <rect x={x} y={y + h * 0.18} width={w} height={h * 0.82} fill="#000" opacity={0.08} />
      <rect x={cx - 4} y={y} width={8} height={h} fill={ribbon} />
      <rect x={x - 2} y={y + h * 0.06} width={w + 4} height={6} fill={ribbon} />
      <path
        d={`M${cx} ${y} C ${cx - 18} ${y - 16}, ${cx - 22} ${y + 2}, ${cx} ${y} C ${cx + 18} ${y - 16}, ${cx + 22} ${y + 2}, ${cx} ${y}`}
        fill={ribbon}
        stroke={ribbon}
        strokeWidth={3}
      />
    </g>
  );
}
