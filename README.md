# Password Security Checker

Analisa uma senha e retorna, em linguagem simples, sua classificação de força, os ataques aos quais ela é vulnerável e sugestões de melhoria. Todo o processamento ocorre no browser — nenhum dado é enviado a servidores.

## Como rodar

**Pré-requisito:** Node.js 18+

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no browser.

## Build para produção

```bash
npm run build
npm run preview
```

## Stack

- React 18 + Vite
- [zxcvbn](https://github.com/dropbox/zxcvbn) para análise de força
- CSS puro, sem dependências de UI
