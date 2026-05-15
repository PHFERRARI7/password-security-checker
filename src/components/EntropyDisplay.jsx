const CLASSES = [
  { limite: 40,       label: 'Insuficiente', mod: 'insuficiente' },
  { limite: 60,       label: 'Aceitável',    mod: 'aceitavel' },
  { limite: 75,       label: 'Boa',          mod: 'boa' },
  { limite: Infinity, label: 'Excelente',    mod: 'excelente' },
]

function classificar(bits) {
  return CLASSES.find(c => bits < c.limite)
}

export default function EntropyDisplay({ result, password, pwnedClean }) {
  if (!result) return null

  const bits = Math.floor(Math.log2(Math.max(1, result.guesses)))
  const { label, mod } = classificar(bits)
  const nistOk = password.length >= 15 && result.score >= 3 && pwnedClean

  return (
    <div className="entropy-row">
      <span className="entropy-bits">
        <strong>{bits}</strong> bits de entropia
      </span>
      <span className={`entropy-class entropy-class--${mod}`}>{label}</span>
      {nistOk && <span className="nist-badge">✓ NIST SP 800-63B 2024</span>}
    </div>
  )
}
