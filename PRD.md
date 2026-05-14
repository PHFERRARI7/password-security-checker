# PRD — Password Security Checker

**Versão:** 1.0  
**Data:** 2026-05-13  
**Status:** Em definição  
**Stack:** Web App (HTML + CSS + JS) com biblioteca zxcvbn

---

## Épico

### EP-01 — Verificador de Segurança de Senhas

> Como usuário, quero digitar uma senha e receber, em linguagem simples, um diagnóstico de segurança com classificação de força, ataques aos quais estou vulnerável e sugestões de melhoria — tudo processado localmente, sem enviar minha senha a nenhum servidor.

---

## User Stories

---

### US-01 — Estrutura base da aplicação

**Como** desenvolvedor,  
**quero** configurar a estrutura de arquivos e dependências do projeto,  
**para que** as demais tarefas possam ser desenvolvidas sobre uma base organizada.

**Critérios de aceite:**
- [x] Projeto criado com `index.html`, `src/main.jsx`, `src/index.css` e `vite.config.js` (stack React + Vite)
- [x] Biblioteca `zxcvbn` integrada via bundle local (`npm install zxcvbn`)
- [x] Página abre no browser sem erros no console (`npm run dev` → HTTP 200)
- [x] README com instruções mínimas de como rodar

---

### US-02 — Campo de entrada de senha

**Como** usuário,  
**quero** digitar minha senha em um campo dedicado,  
**para que** o sistema possa analisá-la.

**Critérios de aceite:**
- [x] Campo `input` do tipo `password` visível na tela
- [x] Botão de mostrar/ocultar senha alterna entre `type="password"` e `type="text"`
- [x] Campo exibe placeholder "Digite sua senha..."
- [x] Nenhum dado é enviado para servidor (verificável via DevTools > Network)

---

### US-03 — Análise de força em tempo real

**Como** usuário,  
**quero** ver a classificação da minha senha (Fraca / Média / Forte) enquanto digito,  
**para que** eu tenha feedback imediato sem precisar clicar em nenhum botão.

**Critérios de aceite:**
- [x] Análise é acionada a cada keystroke (evento `input`)
- [x] Resultado exibe um dos três labels: **Fraca**, **Média** ou **Forte**
- [x] Mapeamento de score do zxcvbn: 0–1 = Fraca / 2–3 = Média / 4 = Forte
- [x] Campo vazio não exibe nenhum resultado

---

### US-04 — Barra de progresso visual

**Como** usuário,  
**quero** ver uma barra colorida que represente a força da senha,  
**para que** eu entenda o nível de segurança de forma rápida e intuitiva.

**Critérios de aceite:**
- [ ] Barra preenchida proporcionalmente ao score (0–4 do zxcvbn)
- [ ] Cor vermelha para Fraca, amarela para Média, verde para Forte
- [ ] Transição suave de cor ao digitar
- [ ] Barra zerada/vazia quando o campo está vazio

---

### US-05 — Explicação do diagnóstico em linguagem simples

**Como** usuário,  
**quero** entender por que minha senha recebeu essa classificação,  
**para que** eu saiba exatamente o que está errado com ela.

**Critérios de aceite:**
- [ ] Card "Por que essa classificação?" exibido abaixo da barra
- [ ] Texto gerado com base nos padrões detectados pelo zxcvbn (ex: "Sua senha contém uma palavra comum", "É muito curta")
- [ ] Linguagem em português, sem jargão técnico
- [ ] Ao menos 1 razão exibida quando a senha for Fraca ou Média

---

### US-06 — Tempo estimado de quebra

**Como** usuário,  
**quero** ver quanto tempo levaria para um atacante quebrar minha senha,  
**para que** eu tenha uma noção concreta do risco.

**Critérios de aceite:**
- [ ] Exibir estimativa no formato: "Seria quebrada em **3 horas**" ou "Levaria **200 anos**"
- [ ] Valor calculado com base no `crack_times_display` do zxcvbn (cenário `offline_slow_hashing_1e4_per_second`)
- [ ] Texto traduzido para português ("less than a second" → "menos de 1 segundo", etc.)
- [ ] Exibido junto ao label de força (Fraca / Média / Forte)

---

### US-07 — Ataques aos quais a senha é vulnerável

**Como** usuário,  
**quero** saber quais tipos de ataques podem comprometer minha senha,  
**para que** eu entenda os riscos de forma educativa.

**Critérios de aceite:**
- [ ] Card "Você está vulnerável a:" exibido quando score ≤ 3
- [ ] Ataques mapeados por regra (ver tabela abaixo):

| Condição detectada | Ataque exibido |
|---|---|
| Comprimento < 10 | Brute Force |
| Palavra do dicionário detectada | Dictionary Attack |
| Senha no top 10k mais comuns | Credential Stuffing |
| Palavra + números no fim | Hybrid Attack |
| Padrão de teclado (qwerty, 123) | Keyboard Walk |
| Sem símbolos e score ≤ 2 | Rainbow Table |

- [ ] Cada ataque exibe 1 frase explicativa em português simples
- [ ] Máximo de 3 ataques exibidos simultaneamente (priorizar os mais críticos)

---

### US-08 — Sugestões de melhoria específicas

**Como** usuário,  
**quero** receber dicas concretas de como melhorar minha senha,  
**para que** eu saiba exatamente o que fazer, não apenas "use uma senha forte".

**Critérios de aceite:**
- [ ] Card "Como melhorar:" exibido quando score ≤ 3
- [ ] Sugestões geradas com base no problema detectado (ex: "Adicione símbolos como !, @, #", "Aumente para pelo menos 12 caracteres")
- [ ] Ao menos 2 sugestões exibidas
- [ ] Quando score = 4, exibir mensagem de parabéns: "Sua senha está ótima! Continue assim."
- [ ] Nenhuma sugestão genérica do tipo "use uma senha forte"

---

### US-09 — Layout responsivo e acessível

**Como** usuário mobile ou desktop,  
**quero** usar o app em qualquer tamanho de tela,  
**para que** a experiência seja boa em qualquer dispositivo.

**Critérios de aceite:**
- [ ] Layout funcional em telas de 375px (mobile) até 1440px (desktop)
- [ ] Contraste de cores aprovado no WCAG AA (ratio mínimo 4.5:1)
- [ ] Campo de senha acessível via teclado (Tab + Enter)
- [ ] Labels e cards legíveis sem zoom em mobile

---

### US-10 — Aviso de privacidade visível

**Como** usuário,  
**quero** ter certeza de que minha senha não está sendo enviada para nenhum lugar,  
**para que** eu me sinta seguro ao usar o app.

**Critérios de aceite:**
- [ ] Texto fixo na tela: "Sua senha nunca sai do seu navegador. Nenhum dado é coletado."
- [ ] Texto visível sem precisar rolar a página
- [ ] Ícone de cadeado ou escudo junto ao texto
- [ ] Verificável via DevTools > Network (zero requisições ao digitar)

---

## Fora de Escopo (v1.0)

- Integração com HaveIBeenPwned API
- Gerador de senhas
- Modo dark/light toggle
- Suporte a múltiplos idiomas
- Histórico de senhas testadas

---

## Definição de Pronto (DoD)

Uma task é considerada concluída quando:
1. Todos os critérios de aceite estão atendidos
2. Funciona nos browsers Chrome e Firefox (versões atuais)
3. Sem erros no console do browser
4. Código revisado e sem dados sensíveis expostos
