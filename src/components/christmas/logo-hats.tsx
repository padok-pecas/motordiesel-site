import Image from "next/image";

import { CHRISTMAS_THEME_ENABLED } from "@/content/christmas";
import { cn } from "@/lib/cn";

// Gorro enviado pela MotorDiesel (PNG 2325×2325 com transparência), recortado e convertido para
// WebP com 200px — o dobro do maior tamanho exibido.
const HAT = { src: "/natal/gorro.webp", width: 200, height: 197 };

/*
 * Posição de cada gorro em % da caixa do logo, medida nos arquivos oficiais: o gorro senta na
 * quina superior esquerda do "P" de PADOK e na do selo MotorDiesel, inclinado como se estivesse
 * na cabeça. Em % acompanha o logo em todos os tamanhos (celular, tablet e desktop).
 */
const PLACEMENTS = {
  // Assinatura horizontal do cabeçalho (768×100).
  header: [
    { left: "-2.2%", top: "-40%", width: "8.4%", rotate: "-14deg" },
    { left: "51.8%", top: "-40%", width: "8.4%", rotate: "-10deg" },
  ],
  // Assinatura empilhada do rodapé (640×357).
  footer: [
    { left: "4.5%", top: "-16%", width: "15%", rotate: "-14deg" },
    { left: "1%", top: "40%", width: "15%", rotate: "-10deg" },
  ],
} as const;

/** Gorros de Natal sobre os logos Padok Peças e MotorDiesel. O pai precisa ser `relative`. */
export function ChristmasLogoHats({ variant }: { variant: keyof typeof PLACEMENTS }) {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return PLACEMENTS[variant].map((p, i) => (
    <Image
      key={i}
      {...HAT}
      alt=""
      sizes={variant === "header" ? "(min-width: 1024px) 33px, 28px" : "36px"}
      className={cn(
        "pointer-events-none absolute h-auto max-w-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] select-none",
      )}
      style={{ left: p.left, top: p.top, width: p.width, rotate: p.rotate }}
    />
  ));
}
