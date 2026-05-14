# Briefing — Password Security Checker

## Visão Geral

Aplicativo que analisa uma senha digitada pelo usuário e entrega, em linguagem simples e direta, três coisas:
1. **Diagnóstico** — fraca / média / forte (e por quê)
2. **Ameaças** — quais ataques explorariam essa senha
3. **Melhorias** — o que fazer para torná-la mais segura

Tudo processado localmente, sem transmitir a senha para nenhum servidor.

---

## Referências de Mercado

| Ferramenta | O que faz bem |
|---|---|
| [zxcvbn (Dropbox)](https://github.com/dropbox/zxcvbn) | Estimativa realista de força, usado pelo Bitwarden e Dropbox |
| [Bitwarden Password Strength](https://bitwarden.com/password-strength/) | UX limpa, feedback em tempo real, mostra tempo de crack |
| [security.org/how-secure-is-my-password](https://www.security.org/how-secure-is-my-password/) | Apresenta resultado em linguagem humana ("levaria 200 anos") |
| [passwordmonster.com](https://www.passwordmonster.com/) | Indicador visual de progresso + dicas específicas |

---

## Funcionalidades Planejadas

### 1. Análise de Força
- **Fraca** — senha óbvia, curta ou sem variedade de caracteres
- **Média** — razoável, mas com pontos de melhoria claros
- **Forte** — longa, variada, sem padrões óbvios

**Critérios avaliados:**
- Comprimento (< 8 fraca / 8–11 média / 12–15 boa / 16+ forte)
- Uso de maiúsculas, minúsculas, números e símbolos
- Presença de palavras do dicionário
- Padrões de teclado (`qwerty`, `asdf`, `123456`)
- Sequências e repetições (`aaaa`, `abcd`)
- Dados pessoais óbvios (anos, nomes comuns)
- Comparação com lista de senhas mais vazadas/comuns

### 2. Vulnerabilidades Identificadas (em linguagem simples)

| Ataque | Quando acionar | Explicação para o usuário |
|---|---|---|
| **Brute Force** | Senha curta (< 10 chars) | "Um computador tentaria todas as combinações possíveis e quebraria essa senha em [X tempo]" |
| **Dictionary Attack** | Contém palavra do dicionário | "Hackers usam listas de palavras reais. Sua senha contém '[palavra]', que está nessas listas" |
| **Rainbow Table** | Senha sem símbolos ou muito comum | "Tabelas pré-calculadas de hashes podem revelar sua senha instantaneamente se o site não usar 'salt'" |
| **Credential Stuffing** | Senha muito comum (top 10k) | "Se essa senha vazou em algum serviço, bots já tentam ela automaticamente em outros sites" |
| **Hybrid Attack** | Palavra + números no fim (ex: `senha123`) | "Combinação de dicionário + números é o padrão mais tentado por atacantes" |
| **Keyboard Walk** | Padrão de teclado detectado | "Sequências como 'qwerty' ou '123' são as primeiras tentativas de qualquer ataque" |

### 3. Sugestões de Melhoria (específicas, não genéricas)
- "Adicione pelo menos 4 caracteres para passar de X anos para Y anos de resistência"
- "Substitua a palavra '[palavra]' por algo não encontrado em dicionários"
- "Adicione um símbolo (!, @, #...) para aumentar muito o espaço de combinações"
- "Evite o padrão detectado: '[trecho]'"
- "Use uma passphrase: 3 palavras aleatórias separadas são mais fortes e fáceis de lembrar"

---

## UX / Interface

### Fluxo Principal
```
[Campo de entrada da senha]  [Botão mostrar/ocultar]
         ↓ (tempo real, enquanto digita)
[Barra de progresso colorida]  FRACA / MÉDIA / FORTE
         ↓
[Card: Por que essa classificação?]
         ↓
[Card: Ataques aos quais você está vulnerável]
         ↓
[Card: Como melhorar]
```

### Princípios de Design
- Feedback em **tempo real** (análise a cada keystroke)
- Linguagem **humana**, não técnica — "quebraria em 3 horas" > "entropia de 28 bits"
- **Cores** claras: vermelho / amarelo / verde
- **Privacidade visível** — lembrete de que nada é enviado para servidores
- Modo **mostrar/ocultar** senha

---

## Stack Técnica (a definir)

Opções discutidas:

| Opção | Prós | Contras |
|---|---|---|
| **Web App (HTML/CSS/JS puro)** | Zero dependências, funciona offline, fácil de hospedar | Sem ecossistema robusto |
| **React + zxcvbn-ts** | Biblioteca battle-tested, TypeScript, componentização | Requer build |
| **Python CLI** | Rápido de prototipar, ótimo para testar a lógica | Sem interface visual |
| **Electron / Tauri** | App desktop offline, privacidade total | Complexidade maior |

**Recomendação inicial:** começar com **Web App simples (HTML + JS + CSS)**, integrando a biblioteca `zxcvbn` para análise de força, e adicionar camada própria de feedback de ataques e melhorias em português.

---

## Próximos Passos

- [ ] Definir stack final
- [ ] Definir se a lista de senhas comuns será embutida ou consultada via API
- [ ] Prototipar a tela principal (wireframe)
- [ ] Implementar análise de força com zxcvbn
- [ ] Implementar mapeamento de ataques → linguagem simples
- [ ] Implementar gerador de sugestões específicas
- [ ] Testes com senhas reais (edge cases)

---

*Referências:*
- *zxcvbn: https://github.com/dropbox/zxcvbn*
- *NIST Password Guidelines (SP 800-63B)*
- *HaveIBeenPwned API (opcional, para verificar vazamentos)*
