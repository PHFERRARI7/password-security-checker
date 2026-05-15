<<<<<<< HEAD
export default function AttacksCard() {
  return <></>
=======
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

export default function AttacksCard({ password, result }) {
  if (!result || result.score > 3) return null

  const ataques = calcularAtaques(password, result)
  if (ataques.length === 0) return null

  return (
    <div className="card">
      <p className="card-title">Vulnerável a:</p>
      <ul className="attacks-list">
        {ataques.map((ataque, i) => (
          <li key={i}>
            <strong>{ataque.nome}</strong>
            <p>{ataque.descricao}</p>
          </li>
        ))}
      </ul>
    </div>
  )
>>>>>>> master
}
