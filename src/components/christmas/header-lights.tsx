import { CHRISTMAS_THEME_ENABLED } from "@/content/christmas";
import { cn } from "@/lib/cn";

import styles from "./christmas.module.css";

// Cores das lâmpadas: dourado e branco quente predominam; vermelho da marca e verde como detalhe.
const BULBS = ["#ffd36b", "#db1d21", "#fff4d6", "#2f9e5b", "#ffd36b", "#fff4d6"];
const COUNT = 36;

/**
 * Cordão de luzes pendurado logo abaixo da faixa tricolor do cabeçalho. Fica fora da caixa do
 * cabeçalho (não mexe em menus nem na altura) e não recebe cliques. No celular, metade das
 * lâmpadas.
 */
export function ChristmasHeaderLights() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-full flex h-4 overflow-hidden"
    >
      {Array.from({ length: COUNT }, (_, i) => (
        <span key={i} className={cn("relative h-full flex-1", i % 2 === 1 && "max-sm:hidden")}>
          {/* Fio em arco entre uma lâmpada e outra */}
          <span className="absolute inset-x-0 top-0 h-2 rounded-b-full border-b border-ink/35" />
          <span
            className={cn(
              "absolute top-[5px] left-1/2 h-2 w-[5px] -translate-x-1/2 rounded-full",
              styles.twinkle,
            )}
            style={
              {
                background: BULBS[i % BULBS.length],
                boxShadow: `0 0 6px 1px ${BULBS[i % BULBS.length]}`,
                "--delay": `${(i % 7) * 0.37}s`,
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
