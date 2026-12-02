import { Sparkles } from "lucide-react";

import { CHRISTMAS_THEME_ENABLED, christmasMessage } from "@/content/christmas";
import { Container } from "@/components/ui/container";

/** Mensagem de Natal no rodapé, entre as colunas e a linha de direitos autorais. */
export function ChristmasFooterMessage() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div className="border-t border-white/10">
      <Container className="flex flex-col items-center gap-3 py-6 text-center sm:flex-row sm:gap-4 sm:text-left">
        <Sparkles className="size-5 shrink-0 text-stripe-yellow" aria-hidden />
        <p className="text-sm leading-relaxed text-white/85">
          {christmasMessage.text}{" "}
          <strong className="font-extrabold text-white">{christmasMessage.closing}</strong>
        </p>
      </Container>
    </div>
  );
}
