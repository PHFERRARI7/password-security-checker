# Setup do Projeto React — US-01

Você é responsável por executar o setup completo da base do projeto Password Security Checker conforme definido no CLAUDE.md e nos critérios de aceite da US-01 do PRD.md.

## O que fazer

### 1. Scaffolding com Vite

Execute na raiz `d:/password-security-checker`:

```bash
npm create vite@latest . -- --template react
```

Se pedir confirmação para sobrescrever a pasta atual, confirme com `y`.

### 2. Instalar dependências

```bash
npm install
npm install zxcvbn
```

### 3. Limpar boilerplate do Vite

Remova o conteúdo padrão que o Vite gera e não usaremos:
- Apague `src/assets/react.svg`
- Apague `public/vite.svg`
- Esvazie `src/App.css` (deixe o arquivo, mas sem conteúdo)
- Substitua `src/App.jsx` pelo esqueleto mínimo abaixo
- Substitua `src/index.css` pelo reset mínimo abaixo

**src/App.jsx** (esqueleto):
```jsx
import './App.css'

function App() {
  return (
    <main className="app">
      <h1>Password Security Checker</h1>
    </main>
  )
}

export default App
```

**src/index.css** (reset mínimo):
```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f7fafc;
  color: #1a202c;
  min-height: 100vh;
}
```

### 4. Criar estrutura de componentes

Crie a pasta `src/components/` e os seguintes arquivos vazios (apenas export default de um fragment por enquanto):

- `src/components/PasswordInput.jsx`
- `src/components/StrengthBar.jsx`
- `src/components/DiagnosticCard.jsx`
- `src/components/AttacksCard.jsx`
- `src/components/SuggestionsCard.jsx`
- `src/components/PrivacyBadge.jsx`

Cada arquivo deve ter o conteúdo mínimo:
```jsx
export default function NomeDoComponente() {
  return <></>
}
```

### 5. Verificar se o zxcvbn está acessível

Em `src/main.jsx`, NÃO importe o zxcvbn ainda — ele será usado nos componentes. Apenas verifique que o `package.json` lista `zxcvbn` nas dependencies.

### 6. Rodar o projeto

Execute:
```bash
npm run dev
```

Confirme que:
- O servidor sobe sem erros
- O browser abre em `http://localhost:5173`
- O `<h1>Password Security Checker</h1>` aparece na tela
- O console do browser não tem erros

### 7. Atualizar CLAUDE.md

No arquivo `CLAUDE.md`, na tabela "Progresso das User Stories", altere a linha da US-01 de:

```
| US-01 | Estrutura base (Vite + React + zxcvbn) | ⬜ Pendente |
```

para:

```
| US-01 | Estrutura base (Vite + React + zxcvbn) | ✅ Concluído |
```

E adicione na seção "Componentes implementados":

```markdown
## Componentes implementados

### Esqueletos criados na US-01
Arquivos vazios criados em `src/components/`, prontos para implementação nas US seguintes:
- `PasswordInput.jsx` — US-02
- `StrengthBar.jsx` — US-04
- `DiagnosticCard.jsx` — US-05
- `AttacksCard.jsx` — US-07
- `SuggestionsCard.jsx` — US-08
- `PrivacyBadge.jsx` — US-10
```

## Critérios de aceite (US-01)

Antes de declarar a task concluída, confirme:
- [ ] `package.json` existe com `react`, `react-dom` e `zxcvbn` nas dependências
- [ ] `npm run dev` sobe sem erros
- [ ] Página exibe o título na tela sem erros no console
- [ ] Pasta `src/components/` existe com os 6 arquivos de componentes
- [ ] CLAUDE.md atualizado com US-01 marcada como concluída
