import { Bus, Car, Tractor, Truck, Van, type LucideIcon } from "lucide-react";

import { CHRISTMAS_THEME_ENABLED } from "@/content/christmas";
import { cn } from "@/lib/cn";

import styles from "./christmas.module.css";

// Ramo de pinheiro que se repete na horizontal (SVG inline, sem requisição extra).
const PINE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="18"><g stroke-linecap="round" stroke-width="2.2"><path d="M0 9h40" stroke="#17552f"/><path d="M4 9l6-7M4 9l6 7M14 9l6-7M14 9l6 7M24 9l6-7M24 9l6 7M34 9l6-7M34 9l6 7" stroke="#2a8a50"/><path d="M9 9l5-5M9 9l5 5M19 9l5-5M19 9l5 5M29 9l5-5M29 9l5 5" stroke="#1d6b3c"/></g></svg>',
)}")`;

// Do leve ao pesado: um enfeite para cada linha atendida.
const ORNAMENTS: {
  icon: LucideIcon;
  label: string;
  string: number;
  tone: "red" | "gold" | "white";
}[] = [
  { icon: Car, label: "Linha leve", string: 14, tone: "red" },
  { icon: Van, label: "Vans", string: 26, tone: "white" },
  { icon: Truck, label: "Caminhões", string: 8, tone: "gold" },
  { icon: Bus, label: "Ônibus", string: 22, tone: "red" },
  { icon: Tractor, label: "Máquinas pesadas", string: 12, tone: "white" },
];

const TONES = {
  red: "bg-[radial-gradient(circle_at_35%_30%,#ff8a8c,#db1d21_45%,#7a0d10)] text-white",
  gold: "bg-[radial-gradient(circle_at_35%_30%,#fff1c1,#e2b23f_50%,#8a6212)] text-ink",
  white: "bg-[radial-gradient(circle_at_35%_30%,#ffffff,#e4e7eb_55%,#9aa3ad)] text-brand",
};

/**
 * Divisa entre o hero e a vitrine: um ramo de pinheiro na emenda das duas seções e, a partir do
 * tablet, enfeites com os veículos atendidos (carro, van, caminhão, ônibus e máquina) pendurados
 * no canto direito, no respiro do topo da vitrine — longe do título e dos filtros. Altura zero:
 * não empurra nenhuma seção.
 */
export function ChristmasSectionGarland() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div aria-hidden className="pointer-events-none relative z-10 h-0">
      <div className="absolute inset-x-0 -top-[9px] h-[18px]" style={{ backgroundImage: PINE }} />
      <div className="mx-auto hidden max-w-7xl justify-end gap-4 px-4 sm:px-6 md:flex lg:gap-6 lg:px-10">
        {ORNAMENTS.map(({ icon: Icon, label, string, tone }, i) => (
          <div
            key={label}
            className={cn("flex flex-col items-center", styles.sway)}
            style={{ "--delay": `${i * 0.7}s` } as React.CSSProperties}
          >
            <span className="w-px bg-[#c9a24a]" style={{ height: string }} />
            <span className="h-1.5 w-2.5 rounded-t-sm bg-[#c9a24a]" />
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full shadow-[0_6px_12px_-4px_rgba(0,0,0,0.35)] lg:size-10",
                TONES[tone],
              )}
            >
              <Icon className="size-4.5 lg:size-5" strokeWidth={2.2} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
