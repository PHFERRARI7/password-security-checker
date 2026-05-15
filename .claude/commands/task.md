# Implementar User Story — $ARGUMENTS

Você vai implementar a user story **$ARGUMENTS** do projeto Password Security Checker.

## Protocolo de execução

### 1. Leia os documentos de referência
- Leia `CLAUDE.md` integralmente para entender as regras, stack e mapeamentos
- Leia a seção correspondente a **$ARGUMENTS** no `PRD.md` para obter os critérios de aceite

### 2. Verifique o estado atual
- Leia os arquivos que serão modificados antes de editá-los
- Verifique se dependências de US anteriores já foram implementadas (ex: US-03 depende de US-02)

### 3. Implemente apenas o que a US pede
Não antecipe funcionalidades de outras US. Os guias por US estão abaixo.

---

## Guia por User Story

### US-02 — Campo de entrada de senha
**Arquivo principal:** `src/components/PasswordInput.jsx`

Implemente:
- Input do tipo `password` com placeholder "Digite sua senha..."
- Botão de mostrar/ocultar que alterna entre `type="password"` e `type="text"`
- O componente recebe props: `value`, `onChange`
- Use o label "Mostrar" / "Ocultar"

Monte o componente em `src/App.jsx`:
```jsx
import { useState } from 'react'
import PasswordInput from './components/PasswordInput'
import './App.css'

function App() {
  const [password, setPassword] = useState('')

  return (
    <main className="app">
      <h1>Password Security Checker</h1>
      <PasswordInput value={password} onChange={setPassword} />
    </main>
  )
}
```

---

### US-03 — Análise de força em tempo real
**Arquivo principal:** `src/App.jsx` (adicionar lógica zxcvbn)

Implemente:
- Import do zxcvbn: `import zxcvbn from 'zxcvbn'`
- Calcule o resultado a cada mudança de senha: `const result = password ? zxcvbn(password) : null`
- Mapeie o score para label:
  - 0–1 → "Fraca"
  - 2–3 → "Média"
  - 4 → "Forte"
- Exiba o label na tela (pode ser um `<p>` simples por ora)
- Campo vazio: não exibir nada

---

### US-04 — Barra de progresso visual
**Arquivo principal:** `src/components/StrengthBar.jsx`

Implemente:
- Props: `score` (0–4), `label` (string)
- Barra com largura proporcional: `width: ${(score / 4) * 100}%`
- Cores conforme CLAUDE.md: vermelho `#e53e3e` / amarelo `#d69e2e` / verde `#38a169`
- Transição CSS: `transition: width 0.3s ease, background-color 0.3s ease`
- Container cinza como fundo da barra
- Barra zerada quando `score` for null/undefined

---

### US-05 — Diagnóstico em linguagem simples
**Arquivo principal:** `src/components/DiagnosticCard.jsx`

Implemente:
- Props: `result` (objeto retornado pelo zxcvbn, pode ser null)
- Título: "Por que essa classificação?"
- Gere as razões a partir de `result.sequence` (matches do zxcvbn):
  - match.pattern === 'dictionary' → "Contém uma palavra comum ou nome"
  - match.pattern === 'sequence' → "Contém uma sequência previsível (ex: abc, 123)"
  - match.pattern === 'repeat' → "Contém caracteres repetidos (ex: aaa)"
  - match.pattern === 'bruteforce' e senha curta → "É muito curta"
  - match.pattern === 'spatial' → "Contém um padrão de teclado (ex: qwerty)"
- Fallback quando nenhum padrão ruim for detectado e score < 4: "Pode ser mais longa e variada"
- Exibir somente quando `result` não for null

---

### US-06 — Tempo estimado de quebra
**Arquivo principal:** `src/App.jsx` (passar dado ao StrengthBar ou criar span próximo ao label)

Implemente:
- Use `result.crack_times_display.offline_slow_hashing_1e4_per_second`
- Traduza os valores para português:

```js
function traduzirTempo(tempo) {
  return tempo
    .replace('less than a second', 'menos de 1 segundo')
    .replace('second', 'segundo').replace('seconds', 'segundos')
    .replace('minute', 'minuto').replace('minutes', 'minutos')
    .replace('hour', 'hora').replace('hours', 'horas')
    .replace('day', 'dia').replace('days', 'dias')
    .replace('month', 'mês').replace('months', 'meses')
    .replace('year', 'ano').replace('years', 'anos')
    .replace('centuries', 'séculos')
}
```

- Exibir junto ao label: "Fraca — seria quebrada em **3 horas**"

---

### US-07 — Ataques mapeados
**Arquivo principal:** `src/components/AttacksCard.jsx`

Implemente:
- Props: `password` (string), `result` (objeto zxcvbn)
- Título: "Vulnerável a:"
- Use a função abaixo para calcular os ataques:

```js
function calcularAtaques(password, result) {
  if (!password || !result) return []

  const ataques = []
  const patterns = result.sequence.map(m => m.pattern)
  const temSimbolo = /[^a-zA-Z0-9]/.test(password)

  if (result.score === 0)
    ataques.push({ nome: 'Credential Stuffing', prioridade: 'alta', descricao: 'Essa senha provavelmente já vazou. Bots a testam automaticamente em outros sites.' })
  if (password.length < 10)
    ataques.push({ nome: 'Brute Force', prioridade: 'alta', descricao: 'Um computador tentaria todas as combinações e quebraria essa senha rapidamente.' })
  if (patterns.includes('spatial') || patterns.includes('sequence'))
    ataques.push({ nome: 'Keyboard Walk', prioridade: 'alta', descricao: 'Sequências de teclado como "qwerty" ou "123" são as primeiras tentativas de qualquer ataque.' })
  if (patterns.includes('dictionary'))
    ataques.push({ nome: 'Dictionary Attack', prioridade: 'alta', descricao: 'Hackers usam listas de palavras reais. Sua senha contém uma delas.' })
  if (result.score <= 2 && !temSimbolo)
    ataques.push({ nome: 'Rainbow Table', prioridade: 'media', descricao: 'Tabelas pré-calculadas podem revelar sua senha instantaneamente se o site não usar proteção adequada.' })
  if (/^[a-zA-Z]+\d+$/.test(password))
    ataques.push({ nome: 'Hybrid Attack', prioridade: 'media', descricao: 'Palavra seguida de números é o padrão mais tentado por atacantes.' })

  const alta = ataques.filter(a => a.prioridade === 'alta')
  const media = ataques.filter(a => a.prioridade === 'media')
  return [...alta, ...media].slice(0, 3)
}
```

- Exibir card somente quando `result.score <= 3`
- Cada ataque: nome em negrito + descrição

---

### US-08 — Sugestões de melhoria
**Arquivo principal:** `src/components/SuggestionsCard.jsx`

Implemente:
- Props: `password` (string), `result` (objeto zxcvbn)
- Título: "Como melhorar:"
- Quando `result.score === 4`: exibir "Sua senha está ótima! Continue assim." (sem lista)
- Caso contrário, gere sugestões específicas:

```js
function gerarSugestoes(password, result) {
  const sugestoes = []
  const patterns = result.sequence.map(m => m.pattern)
  const temSimbolo = /[^a-zA-Z0-9]/.test(password)
  const temMaiuscula = /[A-Z]/.test(password)
  const temNumero = /\d/.test(password)

  if (password.length < 12)
    sugestoes.push(`Aumente para pelo menos 12 caracteres (você tem ${password.length})`)
  if (!temSimbolo)
    sugestoes.push('Adicione um símbolo (!, @, #, $...) para ampliar muito as combinações possíveis')
  if (!temMaiuscula)
    sugestoes.push('Inclua ao menos uma letra maiúscula')
  if (!temNumero)
    sugestoes.push('Inclua ao menos um número')
  if (patterns.includes('dictionary'))
    sugestoes.push('Substitua a palavra detectada por algo que não existe no dicionário')
  if (patterns.includes('spatial') || patterns.includes('sequence'))
    sugestoes.push('Evite sequências de teclado ou numéricas (qwerty, 123, abc)')
  if (sugestoes.length < 2)
    sugestoes.push('Considere usar uma passphrase: 3 palavras aleatórias separadas por símbolos')

  return sugestoes.slice(0, 4)
}
```

---

### US-09 — Layout responsivo e acessível
**Arquivos:** `src/App.css` e ajustes nos componentes

Implemente:
- Container centralizado com `max-width: 600px; margin: 0 auto; padding: 2rem 1rem`
- Em mobile (< 480px): padding reduzido, fontes legíveis sem zoom
- Todos os elementos interativos acessíveis via teclado
- Verificar contraste: texto escuro `#1a202c` sobre fundo `#f7fafc` (ratio > 4.5:1 ✓)
- Cards com `border-radius`, `box-shadow` suave e `padding` adequado
- Botão mostrar/ocultar com `cursor: pointer` e foco visível

---

### US-10 — Aviso de privacidade
**Arquivo principal:** `src/components/PrivacyBadge.jsx`

Implemente:
- Texto fixo: "Sua senha nunca sai do seu navegador. Nenhum dado é coletado."
- Ícone SVG de cadeado inline (sem arquivo externo):
```jsx
const IconeCadeado = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1C9.24 1 7 3.24 7 6v2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6c0-2.76-2.24-5-5-5zm0 2c1.65 0 3 1.35 3 3v2H9V6c0-1.65 1.35-3 3-3zm0 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>
  </svg>
)
```
- Estilo discreto: cor `#718096`, fonte pequena, flexbox com gap
- Posicionar no topo da página, abaixo do `<h1>`

---

## 4. Após implementar

### Reporte o resultado

Ao final, produza obrigatoriamente um relatório com esta estrutura exata:

---

## Entrega — $ARGUMENTS

### Arquivos criados
> Liste cada arquivo novo com caminho relativo e uma linha descrevendo o que ele faz.
> Se nenhum arquivo foi criado, escreva "Nenhum".

| Arquivo | O que faz |
|---|---|
| `src/components/Exemplo.jsx` | Descrição |

### Arquivos modificados
> Liste cada arquivo alterado com caminho relativo, e para cada um mostre o diff resumido:
> quais linhas/blocos foram adicionados ou removidos (não precisa ser diff literal, mas deve ser claro).

| Arquivo | O que mudou |
|---|---|
| `src/App.jsx` | Adicionado import X; state Y; componente Z no JSX |

### Conteúdo dos arquivos alterados
> Para cada arquivo criado ou modificado, exiba o conteúdo completo atual usando bloco de código.
> Isso permite revisão visual sem precisar abrir o editor.

#### `src/components/Exemplo.jsx`
```jsx
// conteúdo completo aqui
```

#### `src/App.jsx`
```jsx
// conteúdo completo aqui
```

### Critérios de aceite
> Marque cada item da US com ✅ (atendido) ou ❌ (pendente).

### Próxima US
> Indique qual é a próxima US e o comando para executá-la.

---
