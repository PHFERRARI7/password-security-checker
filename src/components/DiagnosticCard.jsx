<<<<<<< HEAD
export default function DiagnosticCard() {
  return <></>
=======
const MENSAGENS = {
  dictionary: 'Contém uma palavra comum ou nome',
  sequence: 'Contém uma sequência previsível (ex: abc, 123)',
  repeat: 'Contém caracteres repetidos (ex: aaa)',
  bruteforce: 'É muito curta',
  spatial: 'Contém um padrão de teclado (ex: qwerty)',
}

const CONTEXTUAIS = ['senha', 'admin', 'usuario', 'login', 'acesso', 'brasil', '123mudar']

const DATA_REGEX = /\b(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])(\d{2}|\d{4})\b|\b(\d{4})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\b/

function gerarRazoes(result, password) {
  const vistas = new Set()
  const razoes = []

  for (const match of result.sequence) {
    const msg = MENSAGENS[match.pattern]
    if (msg && !vistas.has(match.pattern)) {
      razoes.push(msg)
      vistas.add(match.pattern)
    }
  }

  if (result.score < 4) {
    if (result.sequence.some(m => m.l33t)) {
      razoes.push("Substituições como @ por 'a' ou 3 por 'e' são amplamente conhecidas por hackers")
    }

    const lower = password.toLowerCase()
    if (CONTEXTUAIS.some(w => lower.includes(w))) {
      razoes.push('Contém uma palavra relacionada ao contexto de acesso — muito fácil de adivinhar')
    }

    if (DATA_REGEX.test(password)) {
      razoes.push('Datas são fáceis de adivinhar, especialmente aniversários')
    }
  }

  if (razoes.length === 0 && result.score < 4) {
    razoes.push('Pode ser mais longa e variada')
  }

  return razoes
}

export default function DiagnosticCard({ result, password }) {
  if (!result) return null

  const razoes = gerarRazoes(result, password)
  if (razoes.length === 0) return null

  return (
    <div className="card">
      <p className="card-title">Por que essa classificação?</p>
      <ul className="diagnostic-list">
        {razoes.map((razao, i) => (
          <li key={i}>{razao}</li>
        ))}
      </ul>
    </div>
  )
>>>>>>> master
}
