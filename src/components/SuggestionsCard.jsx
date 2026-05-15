<<<<<<< HEAD
export default function SuggestionsCard() {
  return <></>
=======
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
  if (sugestoes.length < 2)
    sugestoes.push('Misture letras, números e símbolos de forma imprevisível, sem padrões óbvios')

  return sugestoes.slice(0, 4)
}

export default function SuggestionsCard({ password, result }) {
  if (!result) return null

  if (result.score === 4) {
    return (
      <div className="card">
        <p className="card-title">Como melhorar:</p>
        <p className="suggestions-success">Sua senha está ótima! Continue assim.</p>
      </div>
    )
  }

  const sugestoes = gerarSugestoes(password, result)

  return (
    <div className="card">
      <p className="card-title">Como melhorar:</p>
      <ul className="suggestions-list">
        {sugestoes.map((sugestao, i) => (
          <li key={i}>{sugestao}</li>
        ))}
      </ul>
    </div>
  )
>>>>>>> master
}
