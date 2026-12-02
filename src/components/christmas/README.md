# Decoração de Natal (temporária)

Tudo o que é de Natal fica nesta pasta, em `src/content/christmas.ts` e em `public/natal/`.

| Arquivo                | O que faz                                                                     |
| ---------------------- | ----------------------------------------------------------------------------- |
| `logo-hats.tsx`        | Gorros sobre os logos Padok Peças e MotorDiesel (cabeçalho e rodapé)          |
| `header-lights.tsx`    | Cordão de luzes pendurado sob a faixa tricolor do cabeçalho                   |
| `hero-scene.tsx`       | Neve, guirlandas nos cantos e árvore de peças com presentes (desktop) no hero |
| `section-garland.tsx`  | Ramo de pinheiro entre o hero e a vitrine, com enfeites dos veículos          |
| `footer-message.tsx`   | Mensagem de Natal no rodapé                                                   |
| `christmas.module.css` | Animações (respeitam `prefers-reduced-motion`)                                |

## Desligar

Em `src/content/christmas.ts`, troque `CHRISTMAS_THEME_ENABLED` para `false`. Todos os
componentes passam a não renderizar nada: o site fica igual ao original.

## Remover de vez

1. Apague esta pasta, `src/content/christmas.ts` e `public/natal/`.
2. Tire as linhas que usam `@/components/christmas`:
   - `src/app/page.tsx`: o import, `decoration={<ChristmasHeroScene />}` e `<ChristmasSectionGarland />`;
   - `src/components/layout/header.tsx`: o import e as props `logoDecoration` e `decoration`;
   - `src/components/layout/footer.tsx`: o import, `<ChristmasLogoHats variant="footer" />` e
     `<ChristmasFooterMessage />`.

As props `decoration`/`logoDecoration` do hero e do cabeçalho são encaixes genéricos e podem ficar
para a próxima campanha.
