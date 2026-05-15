import { useState, useEffect } from 'react'

async function sha1Hex(text) {
  const encoder = new TextEncoder()
  const buffer = await window.crypto.subtle.digest('SHA-1', encoder.encode(text))
  return Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
}

async function contarVazamentos(password) {
  const hash = await sha1Hex(password)
  const prefix = hash.slice(0, 5)
  const suffix = hash.slice(5)

  const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`)
  if (!response.ok) throw new Error('API indisponível')
  const text = await response.text()

  for (const line of text.split(/\r?\n/)) {
    const sep = line.indexOf(':')
    if (sep === -1) continue
    if (line.slice(0, sep) === suffix) return parseInt(line.slice(sep + 1), 10)
  }
  return 0
}

export default function PwnedCheck({ password, onStatusChange }) {
  const [status, setStatus] = useState('idle')
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!password) {
      setStatus('idle')
      onStatusChange?.('idle')
      return
    }

    setStatus('checking')
    onStatusChange?.('checking')
    let cancelled = false

    const timer = setTimeout(async () => {
      try {
        const total = await contarVazamentos(password)
        if (cancelled) return
        const s = total > 0 ? 'found' : 'safe'
        setCount(total)
        setStatus(s)
        onStatusChange?.(s)
      } catch {
        if (!cancelled) {
          setStatus('error')
          onStatusChange?.('error')
        }
      }
    }, 600)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [password, onStatusChange])

  if (status === 'idle') return null

  const ESTADOS = {
    checking: { texto: 'Verificando vazamentos...', mod: 'checking' },
    found:    { texto: `⚠️ Senha encontrada em ${count.toLocaleString('pt-BR')} vazamento${count !== 1 ? 's' : ''}`, mod: 'found' },
    safe:     { texto: '✓ Não encontrada em vazamentos conhecidos', mod: 'safe' },
    error:    { texto: 'Verificação de vazamentos indisponível', mod: 'error' },
  }

  const { texto, mod } = ESTADOS[status]
  return <p className={`pwned-status pwned-status--${mod}`}>{texto}</p>
}
