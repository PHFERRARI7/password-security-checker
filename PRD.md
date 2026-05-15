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
<<<<<<< HEAD
- [ ] Barra preenchida proporcionalmente ao score (0–4 do zxcvbn)
- [ ] Cor vermelha para Fraca, amarela para Média, verde para Forte
- [ ] Transição suave de cor ao digitar
- [ ] Barra zerada/vazia quando o campo está vazio
=======
- [x] Barra preenchida proporcionalmente ao score (0–4 do zxcvbn)
- [x] Cor vermelha para Fraca, amarela para Média, verde para Forte
- [x] Transição suave de cor ao digitar
- [x] Barra zerada/vazia quando o campo está vazio
>>>>>>> master

---

### US-05 — Explicação do diagnóstico em linguagem simples

**Como** usuário,  
**quero** entender por que minha senha recebeu essa classificação,  
**para que** eu saiba exatamente o que está errado com ela.

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Card "Por que essa classificação?" exibido abaixo da barra
- [ ] Texto gerado com base nos padrões detectados pelo zxcvbn (ex: "Sua senha contém uma palavra comum", "É muito curta")
- [ ] Linguagem em português, sem jargão técnico
- [ ] Ao menos 1 razão exibida quando a senha for Fraca ou Média
=======
- [x] Card "Por que essa classificação?" exibido abaixo da barra
- [x] Texto gerado com base nos padrões detectados pelo zxcvbn (ex: "Sua senha contém uma palavra comum", "É muito curta")
- [x] Linguagem em português, sem jargão técnico
- [x] Ao menos 1 razão exibida quando a senha for Fraca ou Média
>>>>>>> master

---

### US-06 — Tempo estimado de quebra

**Como** usuário,  
**quero** ver quanto tempo levaria para um atacante quebrar minha senha,  
**para que** eu tenha uma noção concreta do risco.

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Exibir estimativa no formato: "Seria quebrada em **3 horas**" ou "Levaria **200 anos**"
- [ ] Valor calculado com base no `crack_times_display` do zxcvbn (cenário `offline_slow_hashing_1e4_per_second`)
- [ ] Texto traduzido para português ("less than a second" → "menos de 1 segundo", etc.)
- [ ] Exibido junto ao label de força (Fraca / Média / Forte)
=======
- [x] Exibir estimativa no formato: "Seria quebrada em **3 horas**" ou "Levaria **200 anos**"
- [x] Valor calculado com base no `crack_times_display` do zxcvbn (cenário `offline_slow_hashing_1e4_per_second`)
- [x] Texto traduzido para português ("less than a second" → "menos de 1 segundo", etc.)
- [x] Exibido junto ao label de força (Fraca / Média / Forte)
>>>>>>> master

---

### US-07 — Ataques aos quais a senha é vulnerável

**Como** usuário,  
**quero** saber quais tipos de ataques podem comprometer minha senha,  
**para que** eu entenda os riscos de forma educativa.

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Card "Você está vulnerável a:" exibido quando score ≤ 3
- [ ] Ataques mapeados por regra (ver tabela abaixo):
=======
- [x] Card "Você está vulnerável a:" exibido quando score ≤ 3
- [x] Ataques mapeados por regra (ver tabela abaixo):
>>>>>>> master

| Condição detectada | Ataque exibido |
|---|---|
| Comprimento < 10 | Brute Force |
| Palavra do dicionário detectada | Dictionary Attack |
| Senha no top 10k mais comuns | Credential Stuffing |
| Palavra + números no fim | Hybrid Attack |
| Padrão de teclado (qwerty, 123) | Keyboard Walk |
| Sem símbolos e score ≤ 2 | Rainbow Table |

<<<<<<< HEAD
- [ ] Cada ataque exibe 1 frase explicativa em português simples
- [ ] Máximo de 3 ataques exibidos simultaneamente (priorizar os mais críticos)
=======
- [x] Cada ataque exibe 1 frase explicativa em português simples
- [x] Máximo de 3 ataques exibidos simultaneamente (priorizar os mais críticos)
>>>>>>> master

---

### US-08 — Sugestões de melhoria específicas

**Como** usuário,  
**quero** receber dicas concretas de como melhorar minha senha,  
**para que** eu saiba exatamente o que fazer, não apenas "use uma senha forte".

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Card "Como melhorar:" exibido quando score ≤ 3
- [ ] Sugestões geradas com base no problema detectado (ex: "Adicione símbolos como !, @, #", "Aumente para pelo menos 12 caracteres")
- [ ] Ao menos 2 sugestões exibidas
- [ ] Quando score = 4, exibir mensagem de parabéns: "Sua senha está ótima! Continue assim."
- [ ] Nenhuma sugestão genérica do tipo "use uma senha forte"
=======
- [x] Card "Como melhorar:" exibido quando score ≤ 3
- [x] Sugestões geradas com base no problema detectado (ex: "Adicione símbolos como !, @, #", "Aumente para pelo menos 12 caracteres")
- [x] Ao menos 2 sugestões exibidas
- [x] Quando score = 4, exibir mensagem de parabéns: "Sua senha está ótima! Continue assim."
- [x] Nenhuma sugestão genérica do tipo "use uma senha forte"
>>>>>>> master

---

### US-09 — Layout responsivo e acessível

**Como** usuário mobile ou desktop,  
**quero** usar o app em qualquer tamanho de tela,  
**para que** a experiência seja boa em qualquer dispositivo.

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Layout funcional em telas de 375px (mobile) até 1440px (desktop)
- [ ] Contraste de cores aprovado no WCAG AA (ratio mínimo 4.5:1)
- [ ] Campo de senha acessível via teclado (Tab + Enter)
- [ ] Labels e cards legíveis sem zoom em mobile
=======
- [x] Layout funcional em telas de 375px (mobile) até 1440px (desktop)
- [x] Contraste de cores aprovado no WCAG AA (ratio mínimo 4.5:1)
- [x] Campo de senha acessível via teclado (Tab + Enter)
- [x] Labels e cards legíveis sem zoom em mobile
>>>>>>> master

---

### US-10 — Aviso de privacidade visível

**Como** usuário,  
**quero** ter certeza de que minha senha não está sendo enviada para nenhum lugar,  
**para que** eu me sinta seguro ao usar o app.

**Critérios de aceite:**
<<<<<<< HEAD
- [ ] Texto fixo na tela: "Sua senha nunca sai do seu navegador. Nenhum dado é coletado."
- [ ] Texto visível sem precisar rolar a página
- [ ] Ícone de cadeado ou escudo junto ao texto
- [ ] Verificável via DevTools > Network (zero requisições ao digitar)
=======
- [x] Texto fixo na tela: "Sua senha nunca sai do seu navegador. Nenhum dado é coletado."
- [x] Texto visível sem precisar rolar a página
- [x] Ícone de cadeado ou escudo junto ao texto
- [x] Verificável via DevTools > Network (zero requisições ao digitar)
>>>>>>> master

---

## Fora de Escopo (v1.0)

<<<<<<< HEAD
- Integração com HaveIBeenPwned API
- Gerador de senhas
=======
>>>>>>> master
- Modo dark/light toggle
- Suporte a múltiplos idiomas
- Histórico de senhas testadas

---

<<<<<<< HEAD
=======
## Épico

### EP-02 — Experiência Visual Dinâmica

> Como usuário, quero que a interface reaja de forma animada e contextual enquanto analiso minha senha, para que a experiência seja mais envolvente e o feedback seja percebido imediatamente.

---

### US-11 — Animações de entrada e micro-interações

**Como** usuário,  
**quero** ver os cards e elementos aparecerem com animação suave,  
**para que** a interface pareça viva e o feedback visual seja mais claro.

**Critérios de aceite:**
- [x] Cards de diagnóstico, ataques e sugestões entram com animação `fade-in` + `slide-up` ao aparecer (CSS `@keyframes`)
- [x] A barra de força pulsa brevemente ao atingir score 4 (animação de celebração)
- [x] O label de força (Fraca / Média / Forte) faz transição suave de cor via `transition: color`
- [x] Animações respeitam `prefers-reduced-motion`: todos os `@keyframes` são desabilitados quando a preferência do sistema estiver ativa
- [x] Nenhuma animação bloqueia ou atrasa a interação do usuário

---

### US-12 — Checklist visual de critérios de força

**Como** usuário,  
**quero** ver em tempo real quais critérios de força minha senha já atende,  
**para que** eu saiba exatamente o que ainda precisa melhorar sem precisar ler o diagnóstico.

**Critérios de aceite:**
- [x] Componente `CriteriaChecklist` exibido abaixo do campo de senha, visível assim que o usuário começa a digitar
- [x] Critérios monitorados (cada um com indicador ✓ preenchido ou ○ vazio):
  - Comprimento ≥ 12 caracteres
  - Contém letra maiúscula
  - Contém letra minúscula
  - Contém número
  - Contém símbolo (!@#$%...)
- [x] Indicador verde (`#38a169`) para critério atendido, cinza (`#b8b0a8`) para pendente
- [x] Transição de cor suave ao atender cada critério (não pisca, transita)
- [x] Arquivo: `src/components/CriteriaChecklist.jsx`

---

### US-13 — Gerador de senha segura

**Como** usuário,  
**quero** gerar uma senha forte com um clique,  
**para que** eu tenha uma opção segura pronta para usar sem precisar inventar uma.

**Critérios de aceite:**
- [x] Botão "Gerar senha segura" visível na interface
- [x] Senha gerada com `window.crypto.getRandomValues` (não `Math.random`)
- [x] Senha gerada tem exatamente 16 caracteres com pelo menos: 1 maiúscula, 1 minúscula, 1 número, 1 símbolo — garantido por composição controlada
- [x] Senha gerada é inserida automaticamente no campo de senha e analisada em tempo real
- [x] Botão de copiar ao lado do campo: ao clicar, copia para o clipboard e exibe "Copiado!" por 2 segundos, depois volta ao ícone original
- [x] Arquivo: `src/components/PasswordGenerator.jsx`

---

## Épico

### EP-03 — Segurança Avançada (padrões 2024)

> Como usuário preocupado com segurança, quero que o app verifique minha senha contra as melhores práticas atuais do mercado — incluindo vazamentos conhecidos, entropia real e padrões de substituição — para que eu tenha uma avaliação completa e moderna.

---

### US-14 — Verificação de vazamentos (HaveIBeenPwned)

**Como** usuário,  
**quero** saber se minha senha já apareceu em algum vazamento de dados,  
**para que** eu possa descartá-la mesmo que pareça forte.

**Critérios de aceite:**
- [x] Verificação usa a API pública do HaveIBeenPwned com modelo k-anonymity:
  - Computa SHA-1 da senha via `window.crypto.subtle.digest('SHA-1', ...)`
  - Envia apenas os 5 primeiros caracteres do hash hexadecimal para `https://api.pwnedpasswords.com/range/{prefix}`
  - A senha completa **nunca** sai do browser
- [x] Requisição feita somente após o usuário parar de digitar por 600ms (debounce) — nunca a cada keystroke
- [x] Estado visível: "Verificando vazamentos..." enquanto aguarda resposta
- [x] Resultado exibido: "⚠️ Senha encontrada em X vazamentos" (vermelho) ou "✓ Não encontrada em vazamentos conhecidos" (verde)
- [x] Falha silenciosa: se a API não responder, exibir "Verificação de vazamentos indisponível" sem quebrar o app
- [x] Arquivo: `src/components/PwnedCheck.jsx`

---

### US-15 — Exibição de entropia e conformidade NIST

**Como** usuário avançado,  
**quero** ver a entropia real da minha senha em bits e saber se ela está em conformidade com as diretrizes atuais do NIST,  
**para que** eu tenha uma métrica objetiva de segurança além da classificação Fraca/Média/Forte.

**Critérios de aceite:**
- [x] Entropia calculada como `Math.floor(Math.log2(result.guesses))` bits (usando `result.guesses` do zxcvbn)
- [x] Exibida no formato: "**42 bits** de entropia"
- [x] Classificação de entropia:
  - < 40 bits → "Insuficiente"
  - 40–59 bits → "Aceitável"
  - 60–74 bits → "Boa"
  - ≥ 75 bits → "Excelente"
- [x] Badge de conformidade NIST SP 800-63B (2024) exibido quando: comprimento ≥ 15 **e** score zxcvbn ≥ 3 **e** não encontrada em vazamentos (US-14)
- [x] Badge ausente (sem mensagem de erro) quando os critérios não são atendidos
- [x] Arquivo: `src/components/EntropyDisplay.jsx`

---

### US-16 — Detecção avançada de padrões fracos

**Como** usuário,  
**quero** ser avisado sobre padrões sutis que enfraquecem minha senha — como substituições de letras por números (l33tspeak), palavras contextuais e datas —,  
**para que** o diagnóstico seja mais preciso do que apenas "contém palavra comum".

**Critérios de aceite:**
- [x] Detectar l33tspeak: quando o zxcvbn retornar matches com `l33t: true`, exibir "Substituições como @ por 'a' ou 3 por 'e' são amplamente conhecidas por hackers"
- [x] Detectar palavras contextuais: verificar presença (case-insensitive) de `['senha', 'admin', 'usuario', 'login', 'acesso', 'brasil', '123mudar']` na senha; exibir aviso específico se encontradas
- [x] Detectar padrões de data: regex `/\b(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])(\d{2}|\d{4})\b|\b(\d{4})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\b/` detecta datas no formato DDMMAAAA, DDMMAA ou AAAAMMDD; exibir "Datas são fáceis de adivinhar, especialmente aniversários"
- [x] Avisos integrados ao `DiagnosticCard` existente (sem novo componente) como itens adicionais na lista de razões
- [x] Máximo de 1 aviso por categoria (l33t, contextual, data) — sem duplicatas
- [x] Exibido somente quando `result.score < 4`

---

## Épico

### EP-04 — Animações com Framer Motion

> Como usuário, quero que a interface use animações de entrada, saída e micro-interações com qualidade de produto, inclusive animando o desaparecimento de cards — algo impossível com CSS puro — para que a experiência seja mais fluida e polida.

---

### US-17 — Setup e migração dos cards condicionais para Framer Motion

**Como** desenvolvedor,  
**quero** instalar o Framer Motion e migrar as animações de entrada dos cards,  
**para que** os cards também animem ao sair da tela e o código de animação seja centralizado na biblioteca.

**Critérios de aceite:**
- [x] `framer-motion` instalado via `npm install framer-motion` e listado em `dependencies` no `package.json`
- [x] `@keyframes card-in` e a declaração `.card { animation: ... }` removidos de `App.css` (substituídos por Framer Motion)
- [x] Em `App.jsx`, cada card condicional (`DiagnosticCard`, `AttacksCard`, `SuggestionsCard`, `PwnedCheck`, `EntropyDisplay`) envolto em `<AnimatePresence>` com um `<motion.div>` filho
- [x] Variantes de animação: `initial={{ opacity: 0, y: 8 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: -4 }}`
- [x] `transition={{ duration: 0.2, ease: 'easeOut' }}`
- [x] Respeita `prefers-reduced-motion` via hook `useReducedMotion()` do Framer Motion: quando ativo, variantes colapsam para sem movimento (apenas opacity, sem y)
- [x] Build sem erros; zero animações CSS de entrada duplicadas com as do Framer Motion

---

### US-18 — Barra de força e checklist animados com Framer Motion

**Como** usuário,  
**quero** que a barra de força use física de spring ao crescer e mudar de cor, e que o checklist apareça em cascata,  
**para que** o feedback visual seja mais expressivo e natural.

**Critérios de aceite:**
- [x] Em `StrengthBar.jsx`, a `<div>` interna substituída por `<motion.div>` com `animate={{ width: '...%', backgroundColor: '...' }}`
- [x] Transição da largura e cor da barra usa `transition={{ type: 'spring', stiffness: 180, damping: 22 }}` (sem `transition` CSS para essas propriedades)
- [x] A animação de pulso ao score 4 substituída por `animate` com sequência `filter: brightness()` via `variants` (remove `@keyframes bar-pulse` e `.strength-bar-fill--forte` do `App.css`)
- [x] Em `CriteriaChecklist.jsx`, cada `<li>` substituído por `<motion.li>` com `initial={{ opacity: 0, x: -6 }}`, `animate={{ opacity: 1, x: 0 }}` e `transition={{ delay: index * 0.045, duration: 0.18 }}` (stagger leve)
- [x] `transition: color` permanece no CSS para a cor do ícone (Framer Motion não gerencia essa propriedade; sem conflito)
- [x] `useReducedMotion` herdado do padrão estabelecido em US-17: quando ativo, spring é substituído por `duration: 0` (sem movimento)

---

### US-19 — Micro-interações nos elementos interativos

**Como** usuário,  
**quero** sentir resposta tátil ao passar o mouse e clicar nos botões, e ver o label de força e o texto "Copiado!" trocarem com animação,  
**para que** cada interação tenha feedback imediato e a interface pareça responsiva.

**Critérios de aceite:**
- [x] Em `PasswordGenerator.jsx`: botão "Gerar senha segura" recebe `whileHover={{ scale: 1.01 }}` e `whileTap={{ scale: 0.97 }}`; botão "Copiar" recebe `whileTap={{ scale: 0.93 }}`
- [x] Em `PasswordInput.jsx`: botão de mostrar/ocultar recebe `whileTap={{ scale: 0.93 }}`
- [x] O texto do botão "Copiar" / "Copiado!" animado com `<AnimatePresence mode="wait">` + `key={copiado}`: `initial={{ opacity: 0, y: -4 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: 4 }}`, `transition={{ duration: 0.15 }}`
- [x] Em `App.jsx`, o `<p className="strength-label">` substituído por `<AnimatePresence mode="wait">` + `<motion.p key={label}>` com `initial={{ opacity: 0, x: -8 }}`, `animate={{ opacity: 1, x: 0 }}`, `exit={{ opacity: 0 }}`, `transition={{ duration: 0.18 }}`
- [x] `useReducedMotion` aplicado: quando ativo, `whileHover`, `whileTap` e variantes com `x`/`y` desabilitados (apenas opacity permitida)
- [x] Nenhum `scale` ou `translate` em elementos de texto longo (apenas em botões) para evitar blur de subpixel

### US-20 — Botão de limpar o campo de senha

**Como** usuário,  
**quero** poder limpar o campo de senha com um único clique,  
**para que** eu possa recomeçar a digitar sem precisar apagar caractere por caractere — especialmente útil após gerar uma senha aleatória.

**Critérios de aceite:**
- [x] Botão "×" aparece dentro do wrapper do input (`password-input-wrapper`), entre o campo e o botão "Mostrar/Ocultar", somente quando `password.length > 0`
- [x] Ao clicar no "×": o campo é limpo (`password = ''`) e o foco retorna ao input
- [x] Ao limpar o campo, `PasswordGenerator` detecta a mudança (`useEffect` com dependência no `password` recebido como nova prop `value`) e reseta seus estados internos `gerada` e `copiado` para `''` / `false` — eliminando o botão "Copiar" órfão
- [x] Botão "×" acessível via teclado com `aria-label="Limpar senha"`
- [x] Animação de entrada/saída do botão "×" com `AnimatePresence` + `motion.button` (`initial={{ opacity: 0, scale: 0.7 }}`, `animate={{ opacity: 1, scale: 1 }}`, `exit={{ opacity: 0, scale: 0.7 }}`), respeitando `useReducedMotion`
- [x] `whileTap={{ scale: 0.85 }}` no botão "×" (desabilitado quando `useReducedMotion` ativo)
- [x] Arquivos modificados: `src/components/PasswordInput.jsx`, `src/components/PasswordGenerator.jsx`, `src/App.jsx` e `src/App.css`

---

>>>>>>> master
## Definição de Pronto (DoD)

Uma task é considerada concluída quando:
1. Todos os critérios de aceite estão atendidos
2. Funciona nos browsers Chrome e Firefox (versões atuais)
3. Sem erros no console do browser
4. Código revisado e sem dados sensíveis expostos
