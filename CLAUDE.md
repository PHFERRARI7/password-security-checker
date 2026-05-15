# CLAUDE.md — Password Security Checker

Este arquivo guia o Claude em todas as conversas deste projeto.
Leia-o integralmente antes de qualquer ação de código.

---

## Documentos de referência

| Arquivo | Propósito |
|---|---|
| [briefing.md](briefing.md) | Visão geral, referências de mercado e UX |
<<<<<<< HEAD
| [PRD.md](PRD.md) | Épico EP-01 + User Stories US-01 a US-10 com critérios de aceite |
=======
| [PRD.md](PRD.md) | Épicos EP-01, EP-02, EP-03, EP-04 + User Stories US-01 a US-20 com critérios de aceite |
>>>>>>> master

Antes de implementar qualquer funcionalidade, consulte a US correspondente no PRD.md para verificar os critérios de aceite.

---

## Stack obrigatória

- **Framework:** React (Vite como bundler)
- **Linguagem:** JavaScript (sem TypeScript nesta versão)
- **Análise de força:** biblioteca `zxcvbn`
<<<<<<< HEAD
=======
- **Animações:** biblioteca `framer-motion` (EP-04, US-17–19)
>>>>>>> master
- **Estilo:** CSS puro (sem Tailwind, sem CSS-in-JS)
- **Sem backend** — todo processamento ocorre no browser

---

## Estrutura de pastas esperada

```
password-security-checker/
├── CLAUDE.md
├── PRD.md
├── briefing.md
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── PasswordInput.jsx
        ├── StrengthBar.jsx
        ├── DiagnosticCard.jsx
        ├── AttacksCard.jsx
        ├── SuggestionsCard.jsx
<<<<<<< HEAD
        └── PrivacyBadge.jsx
=======
        ├── PrivacyBadge.jsx
        ├── CriteriaChecklist.jsx   ← US-12
        ├── PasswordGenerator.jsx   ← US-13
        ├── PwnedCheck.jsx          ← US-14
        └── EntropyDisplay.jsx      ← US-15
>>>>>>> master
```

---

## Regras de desenvolvimento

1. **Uma US por vez** — implemente apenas o que a US atual pede; não antecipe funcionalidades de outras US.
2. **Português** — todos os textos exibidos ao usuário devem estar em português.
<<<<<<< HEAD
3. **Privacidade** — nenhuma chamada de rede deve ocorrer enquanto o usuário digita a senha.
4. **Sem comentários óbvios** — comente apenas decisões não óbvias ou workarounds.
5. **Sem dependências extras** — não adicione bibliotecas além das já definidas na stack sem alinhamento.
=======
3. **Privacidade** — nenhuma chamada de rede deve ocorrer enquanto o usuário digita a senha. Exceção: US-14 usa debounce de 600ms (a requisição só sai após o usuário parar de digitar).
4. **Sem comentários óbvios** — comente apenas decisões não óbvias ou workarounds.
5. **Dependências aprovadas:** `react`, `react-dom`, `zxcvbn`, `framer-motion`. Não adicione outras bibliotecas sem alinhamento explícito.
>>>>>>> master
6. **Critérios de aceite são o DoD** — uma US só está pronta quando todos os checkboxes do PRD.md estiverem atendidos.

---

## Mapeamento zxcvbn → labels do app

| Score zxcvbn | Label | Cor da barra |
|---|---|---|
| 0–1 | Fraca | `#e53e3e` (vermelho) |
| 2–3 | Média | `#d69e2e` (amarelo) |
| 4 | Forte | `#38a169` (verde) |

---

## Mapeamento de ataques (US-07)

| Condição | Ataque | Prioridade |
|---|---|---|
| `password.length < 10` | Brute Force | Alta |
| `sequence` ou `repeat` no match zxcvbn | Keyboard Walk | Alta |
| `dictionary` no match zxcvbn | Dictionary Attack | Alta |
| Score ≤ 2 e sem símbolos | Rainbow Table | Média |
| Palavra + dígitos no fim (regex `/^[a-zA-Z]+\d+$/`) | Hybrid Attack | Média |
| Score = 0 | Credential Stuffing | Alta |

Exibir no máximo 3 ataques. Priorizar pelos de alta prioridade primeiro.

---

<<<<<<< HEAD
=======
## Mapeamento de entropia (US-15)

Entropia calculada como `Math.floor(Math.log2(result.guesses))` bits.

| Bits | Classificação |
|---|---|
| < 40 | Insuficiente |
| 40–59 | Aceitável |
| 60–74 | Boa |
| ≥ 75 | Excelente |

Badge NIST SP 800-63B (2024) exibido quando: `password.length >= 15` **e** `result.score >= 3` **e** não encontrada em vazamentos (US-14 = limpa).

---

## Padrões Framer Motion (EP-04)

### Redução de movimento
Sempre ler `const reducedMotion = useReducedMotion()` no componente. Quando `true`:
- Remover `x` e `y` das variantes (usar apenas `opacity`)
- Substituir `type: 'spring'` por `duration: 0`
- Manter `whileHover` e `whileTap` vazios (`{}`) ou omiti-los

### Variante padrão de card
```js
const cardVariants = {
  initial: { opacity: 0, y: reducedMotion ? 0 : 8 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: reducedMotion ? 0 : -4 },
}
```
`transition={{ duration: 0.2, ease: 'easeOut' }}`

### AnimatePresence
- Usar `<AnimatePresence>` em `App.jsx` em volta de cada bloco condicional
- Usar `mode="wait"` apenas quando dois elementos compartilham o mesmo espaço (ex: label de força, texto Copiar/Copiado)
- Todo `motion.*` dentro de `AnimatePresence` precisa de `key` único e estável

### Spring da barra
`transition={{ type: 'spring', stiffness: 180, damping: 22 }}` — não usar `transition` CSS para `width` ou `background-color` na barra após a migração

### Botões interativos
`whileHover={{ scale: 1.01 }}` + `whileTap={{ scale: 0.97 }}` — aplicar somente em botões, nunca em textos longos

---

## Regras da HaveIBeenPwned (US-14)

- Endpoint: `https://api.pwnedpasswords.com/range/{5-char-prefix}`
- Hash: SHA-1 via `window.crypto.subtle.digest('SHA-1', encoder.encode(password))`
- Enviar apenas os 5 primeiros caracteres do hash em maiúsculas — a senha nunca sai do browser
- Debounce: 600ms após o usuário parar de digitar
- Falha silenciosa: nunca quebra o app

---

>>>>>>> master
## Progresso das User Stories

Atualize esta seção ao concluir cada US.

| US | Descrição | Status |
|---|---|---|
| US-01 | Estrutura base (Vite + React + zxcvbn) | ✅ Concluído |
| US-02 | Campo de entrada com mostrar/ocultar | ✅ Concluído |
| US-03 | Análise de força em tempo real | ✅ Concluído |
<<<<<<< HEAD
| US-04 | Barra de progresso visual | ⬜ Pendente |
| US-05 | Diagnóstico em linguagem simples | ⬜ Pendente |
| US-06 | Tempo estimado de quebra | ⬜ Pendente |
| US-07 | Ataques mapeados | ⬜ Pendente |
| US-08 | Sugestões de melhoria específicas | ⬜ Pendente |
| US-09 | Layout responsivo e acessível | ⬜ Pendente |
| US-10 | Aviso de privacidade visível | ⬜ Pendente |
=======
| US-04 | Barra de progresso visual | ✅ Concluído |
| US-05 | Diagnóstico em linguagem simples | ✅ Concluído |
| US-06 | Tempo estimado de quebra | ✅ Concluído |
| US-07 | Ataques mapeados | ✅ Concluído |
| US-08 | Sugestões de melhoria específicas | ✅ Concluído |
| US-09 | Layout responsivo e acessível | ✅ Concluído |
| US-10 | Aviso de privacidade visível | ✅ Concluído |
| **EP-02** | **Experiência Visual Dinâmica** | |
| US-11 | Animações de entrada e micro-interações | ✅ Concluído |
| US-12 | Checklist visual de critérios de força | ✅ Concluído |
| US-13 | Gerador de senha segura | ✅ Concluído |
| **EP-03** | **Segurança Avançada (padrões 2024)** | |
| US-14 | Verificação de vazamentos (HaveIBeenPwned) | ✅ Concluído |
| US-15 | Exibição de entropia e conformidade NIST | ✅ Concluído |
| US-16 | Detecção avançada de padrões fracos | ✅ Concluído |
| **EP-04** | **Animações com Framer Motion** | |
| US-17 | Setup e migração dos cards para Framer Motion | ✅ Concluído |
| US-18 | Barra de força e checklist animados | ✅ Concluído |
| US-19 | Micro-interações nos elementos interativos | ✅ Concluído |
| US-20 | Botão de limpar o campo de senha | ✅ Concluído |
>>>>>>> master

---

## Skills disponíveis (slash commands)

| Comando | Arquivo | O que faz |
|---|---|---|
| `/setup-project` | `.claude/commands/setup-project.md` | Scaffolding completo: Vite + React + zxcvbn, estrutura de pastas e componentes vazios (US-01) |
| `/task US-xx` | `.claude/commands/task.md` | Implementa a user story informada (US-02 a US-10) seguindo os critérios de aceite do PRD |
| `/valid US-xx` | `.claude/commands/valid.md` | Valida a US: verifica critérios de aceite e qualidade do código, corrige falhas e atualiza checkboxes no PRD.md |

---

## Como incrementar este arquivo

Ao concluir uma US:
1. Marque o status como `✅ Concluído` na tabela acima
2. Se a US introduzir um padrão novo (componente, hook, utilitário), documente-o em uma seção nova abaixo de "Componentes implementados"

Ao criar uma nova skill:
1. Adicione uma linha na tabela "Skills disponíveis" acima

---

## Componentes implementados

### Esqueletos criados na US-01

Arquivos em `src/components/`, prontos para implementação nas US seguintes:

| Arquivo | Implementado em |
|---|---|
<<<<<<< HEAD
| `PasswordInput.jsx` | US-02 ✅ — props `value`, `onChange`; toggle mostrar/ocultar com estado local |
| `StrengthBar.jsx` | US-04 |
| `DiagnosticCard.jsx` | US-05 |
| `AttacksCard.jsx` | US-07 |
| `SuggestionsCard.jsx` | US-08 |
| `PrivacyBadge.jsx` | US-10 |
=======
| `PasswordInput.jsx` | US-02 ✅ + US-19 ✅ + US-20 ✅ — props `value`, `onChange`, `onClear`; toggle mostrar/ocultar; botão "×" (`clear-btn`) com `AnimatePresence` + `motion.button` condicional em `value.length > 0`; `useRef` para refoco após limpar |
| `StrengthBar.jsx` | US-04 ✅ + US-18 ✅ — props `score`, `label`; `motion.div` com `variants` (idle/forte) + `custom`; spring `stiffness:180 damping:22`; pulso `filter brightness` no variant `forte`; `useReducedMotion` → `duration:0` |
| `DiagnosticCard.jsx` | US-05 ✅ + US-16 ✅ — props `result`, `password`; razões de `result.sequence` + l33t (m.l33t), contextual (7 palavras, case-insensitive) e data (regex PRD); max 1 aviso por categoria; guard `score < 4` |
| `AttacksCard.jsx` | US-07 ✅ — props `password`, `result`; `calcularAtaques` prioriza alta → média, máx 3; oculto para score > 3 |
| `SuggestionsCard.jsx` | US-08 ✅ — props `password`, `result`; score 4 → mensagem de parabéns; score < 4 → lista `gerarSugestoes` (máx 4, fallback se < 2) |
| `PrivacyBadge.jsx` | US-10 ✅ — sem props; ícone SVG inline `aria-hidden`; texto fixo de privacidade; posicionado após o header, antes do input |
| `CriteriaChecklist.jsx` | US-12 ✅ + US-18 ✅ — prop `password`; 5 critérios; `motion.li` com stagger `delay: index * 0.045`; `x` colapsado quando `useReducedMotion`; `transition: color` no CSS permanece |
| `PasswordGenerator.jsx` | US-13 ✅ + US-19 ✅ + US-20 ✅ — props `onChange`, `value`; `useEffect` reseta `gerada`/`copiado` quando `value === ''`; `motion.button` com `whileHover/whileTap`; texto Copiar/Copiado! com `AnimatePresence mode="wait"` |
| `PwnedCheck.jsx` | US-14 ✅ — props `password`, `onStatusChange?`; SHA-1 via `crypto.subtle`; envia só 5 chars do hash; debounce 600ms; flag `cancelled` evita race condition; notifica App via callback opcional |
| `EntropyDisplay.jsx` | US-15 ✅ — props `result`, `password`, `pwnedClean`; `Math.floor(Math.log2(result.guesses))`; 4 classes (Insuficiente/Aceitável/Boa/Excelente); badge NIST quando length≥15 + score≥3 + pwnedClean |

### Padrão de animação estabelecido na US-17

Cards condicionais em `App.jsx` seguem este padrão:
- `useReducedMotion()` lido uma vez por render; `y` colapsado para `0` quando ativo
- `cardVariants` com `initial/animate/exit`; `cardTransition` com `duration: 0.2, ease: 'easeOut'`
- Cada card envolto em `<AnimatePresence>` independente + `<motion.div key="...">` filho
- `@keyframes card-in` e `.card { animation }` removidos do CSS — Framer Motion é a única fonte de animações de entrada/saída de cards
>>>>>>> master
