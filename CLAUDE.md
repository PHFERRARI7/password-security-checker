# CLAUDE.md — Password Security Checker

Este arquivo guia o Claude em todas as conversas deste projeto.
Leia-o integralmente antes de qualquer ação de código.

---

## Documentos de referência

| Arquivo | Propósito |
|---|---|
| [briefing.md](briefing.md) | Visão geral, referências de mercado e UX |
| [PRD.md](PRD.md) | Épico EP-01 + User Stories US-01 a US-10 com critérios de aceite |

Antes de implementar qualquer funcionalidade, consulte a US correspondente no PRD.md para verificar os critérios de aceite.

---

## Stack obrigatória

- **Framework:** React (Vite como bundler)
- **Linguagem:** JavaScript (sem TypeScript nesta versão)
- **Análise de força:** biblioteca `zxcvbn`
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
        └── PrivacyBadge.jsx
```

---

## Regras de desenvolvimento

1. **Uma US por vez** — implemente apenas o que a US atual pede; não antecipe funcionalidades de outras US.
2. **Português** — todos os textos exibidos ao usuário devem estar em português.
3. **Privacidade** — nenhuma chamada de rede deve ocorrer enquanto o usuário digita a senha.
4. **Sem comentários óbvios** — comente apenas decisões não óbvias ou workarounds.
5. **Sem dependências extras** — não adicione bibliotecas além das já definidas na stack sem alinhamento.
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

## Progresso das User Stories

Atualize esta seção ao concluir cada US.

| US | Descrição | Status |
|---|---|---|
| US-01 | Estrutura base (Vite + React + zxcvbn) | ✅ Concluído |
| US-02 | Campo de entrada com mostrar/ocultar | ✅ Concluído |
| US-03 | Análise de força em tempo real | ✅ Concluído |
| US-04 | Barra de progresso visual | ⬜ Pendente |
| US-05 | Diagnóstico em linguagem simples | ⬜ Pendente |
| US-06 | Tempo estimado de quebra | ⬜ Pendente |
| US-07 | Ataques mapeados | ⬜ Pendente |
| US-08 | Sugestões de melhoria específicas | ⬜ Pendente |
| US-09 | Layout responsivo e acessível | ⬜ Pendente |
| US-10 | Aviso de privacidade visível | ⬜ Pendente |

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
| `PasswordInput.jsx` | US-02 ✅ — props `value`, `onChange`; toggle mostrar/ocultar com estado local |
| `StrengthBar.jsx` | US-04 |
| `DiagnosticCard.jsx` | US-05 |
| `AttacksCard.jsx` | US-07 |
| `SuggestionsCard.jsx` | US-08 |
| `PrivacyBadge.jsx` | US-10 |
