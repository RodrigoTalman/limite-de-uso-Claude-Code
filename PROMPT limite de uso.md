# Prompt: mod "limite-de-uso"

Crie um mod do Claude Code chamado **limite-de-uso** que mostra, acima do campo de
mensagem, duas barras de bateria com o limite de uso da minha assinatura.

## O que mostrar

- Duas barras, uma em cada linha:
  - **Diário (5h)**: a janela de 5 horas (`five_hour`).
  - **Semanal**: a janela de 7 dias (`seven_day`).
- Cada linha tem: o rótulo, a barra e a porcentagem que **resta** (por exemplo `62%`).
  Sem a palavra "restante", sem data e sem horário de reinício.
- A barra funciona como a bateria do celular: começa cheia e vai **esvaziando**
  conforme o uso aumenta. Largura do preenchimento = 100 − porcentagem usada.
- A cor do preenchimento muda conforme o que resta:
  - mais de 50%: verde (`success`);
  - de 20% a 50%: amarelo (`warning`);
  - menos de 20%: vermelho (`error`).
- A barra é "gordinha": no app desktop, altura 0.7 e largura 160; no terminal,
  altura 2 e largura 24. O fundo da barra (a parte vazia) é `promptBorder` no
  desktop e `userMessageBackground` no terminal.
- Se não houver dados de limite (conta sem assinatura ou antes da primeira
  medição), não mostre nada.

## Como construir

- Use o evento `session.measure` e leia `e.rateLimits` (cada item tem `kind`,
  `percentUsed` e `resetsAt`). Guarde só as janelas `five_hour` e `seven_day`
  num valor de estado (`atom`) chamado `janelas`.
- Desenhe com um hook `ui.render` no componente `AbovePrompt`, que funciona no
  terminal, no app desktop e no VS Code. **Não** use `$.ui.status`: a status
  line só aparece no terminal.
- Use `$.ui.resolve(e)` para pegar `Box` e `Text`, e `e.surface` para saber se é
  terminal.
- Declare o estado em `types/index.d.ts` (`'limite-de-uso': { janelas: Janela[] }`)
  e cite esse arquivo em `plugin.json` no campo `types`.

## Estrutura de arquivos

Dentro da pasta de mods, em `limite-de-uso/`:

- `.claude-plugin/plugin.json`
- `hooks/hooks.json` com `{ "modules": ["./register.tsx"] }`
- `hooks/register.tsx`
- `types/index.d.ts`

## Ao terminar

Rode `claude plugin validate` na pasta do mod e me diga o resultado. Escreva
tudo em português.
