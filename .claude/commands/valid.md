# Validar User Story — $ARGUMENTS

Você vai validar a implementação da **$ARGUMENTS** do projeto Password Security Checker.

## Protocolo de validação

### 1. Leia os documentos de referência
- Leia `CLAUDE.md` para entender as regras de stack, padrões e mapeamentos obrigatórios
- Leia a seção **$ARGUMENTS** no `PRD.md` e extraia cada critério de aceite

### 2. Leia todos os arquivos relevantes para $ARGUMENTS

Leia o código implementado. Use o mapa abaixo para saber quais arquivos inspecionar:

| US | Arquivos a inspecionar |
|---|---|
| US-01 | `package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `vite.config.js` |
| US-02 | `src/components/PasswordInput.jsx`, `src/App.jsx` |
| US-03 | `src/App.jsx` |
| US-04 | `src/components/StrengthBar.jsx`, `src/App.jsx`, `src/App.css` |
| US-05 | `src/components/DiagnosticCard.jsx`, `src/App.jsx` |
| US-06 | `src/App.jsx`, `src/components/StrengthBar.jsx` |
| US-07 | `src/components/AttacksCard.jsx`, `src/App.jsx` |
| US-08 | `src/components/SuggestionsCard.jsx`, `src/App.jsx` |
| US-09 | `src/App.css`, todos os componentes |
| US-10 | `src/components/PrivacyBadge.jsx`, `src/App.jsx` |

### 3. Verifique cada critério de aceite

Para cada checkbox da **$ARGUMENTS** no PRD.md:

1. **Leia o código** e determine se o critério está atendido
2. **Execute verificações** quando necessário:
   - Existência de arquivos: verifique com leitura direta
   - Dependências: inspecione `package.json`
   - Build sem erros: rode `npm run build` em `d:/password-security-checker`
   - Servidor respondendo: `curl -s -o /dev/null -w "%{http_code}" http://localhost:5173`
   - Chamadas de rede: verifique se há `fetch`, `axios`, `XMLHttpRequest` ou imports de APIs externas nos arquivos relevantes

### 4. Analise a qualidade do código

Além dos critérios de aceite, verifique:

**Regras da stack (CLAUDE.md):**
- [ ] Usa React com JSX (não HTML/JS puro)
- [ ] Sem TypeScript (apenas `.jsx` e `.js`)
- [ ] Sem bibliotecas além de `react`, `react-dom` e `zxcvbn`
- [ ] CSS puro (sem Tailwind, sem styled-components, sem CSS modules)
- [ ] Zero chamadas de rede nos arquivos implementados

**Qualidade geral:**
- [ ] Sem comentários óbvios (apenas decisões não óbvias)
- [ ] Textos ao usuário em português
- [ ] Props bem nomeadas e consistentes com o restante do projeto
- [ ] Sem código morto (variáveis não usadas, imports desnecessários)
- [ ] Sem `console.log` esquecidos

### 5. Corrija os problemas encontrados

Se qualquer critério ou regra de qualidade estiver falhando:
1. Identifique a causa raiz
2. Corrija diretamente no arquivo correspondente
3. Rode `npm run build` novamente para confirmar que a correção não introduziu novos erros
4. Documente o que foi corrigido no relatório final

### 6. Atualize o PRD.md e o CLAUDE.md

Somente após confirmar que **todos** os critérios estão atendidos (com ou sem correções):

**PRD.md:** substitua cada `- [ ]` da **$ARGUMENTS** por `- [x]`.

**CLAUDE.md:**
1. Marque a **$ARGUMENTS** como `✅ Concluído` na tabela "Progresso das User Stories"
2. Se a US introduziu um padrão novo (componente, hook, utilitário), documente-o na seção "Componentes implementados"

Exemplo — antes:
```
- [ ] Campo `input` do tipo `password` visível na tela
- [ ] Botão de mostrar/ocultar senha alterna entre `type="password"` e `type="text"`
```

Depois:
```
- [x] Campo `input` do tipo `password` visível na tela
- [x] Botão de mostrar/ocultar senha alterna entre `type="password"` e `type="text"`
```

Se algum critério não puder ser atendido automaticamente (ex: requer inspeção visual no browser), marque-o com `- [~]` e explique no relatório.

### 7. Emita o relatório final

Ao terminar, produza um relatório com esta estrutura:

```
## Relatório de Validação — $ARGUMENTS

### Critérios de aceite
- [x] critério 1 — OK
- [x] critério 2 — OK
- [x] critério N — corrigido: [descrição breve do problema e da correção]

### Qualidade do código
- [x] Stack correta
- [x] Sem chamadas de rede
- [x] Textos em português
- [x] Sem código morto

### Correções aplicadas
> Liste aqui qualquer problema encontrado e como foi corrigido.
> Se nenhum problema foi encontrado, escreva "Nenhuma correção necessária."

### Status final
✅ $ARGUMENTS validada e aprovada  —  PRD.md e CLAUDE.md atualizados
```
