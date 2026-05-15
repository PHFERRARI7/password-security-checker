import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const MAIUSCULAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const MINUSCULAS = 'abcdefghijklmnopqrstuvwxyz'
const NUMEROS    = '0123456789'
const SIMBOLOS   = '!@#$%&*()-_=+[]{}|;:,.<>?'
const TODOS      = MAIUSCULAS + MINUSCULAS + NUMEROS + SIMBOLOS

function gerarSenha() {
  const buf = new Uint32Array(20)
  window.crypto.getRandomValues(buf)

  // Garante ao menos 1 de cada categoria nos primeiros 4 slots
  const chars = [
    MAIUSCULAS[buf[0] % MAIUSCULAS.length],
    MINUSCULAS[buf[1] % MINUSCULAS.length],
    NUMEROS[buf[2]    % NUMEROS.length],
    SIMBOLOS[buf[3]   % SIMBOLOS.length],
  ]
  for (let i = 4; i < 16; i++) {
    chars.push(TODOS[buf[i] % TODOS.length])
  }

  // Fisher-Yates com valores crypto para embaralhar
  const shuffle = new Uint32Array(16)
  window.crypto.getRandomValues(shuffle)
  for (let i = chars.length - 1; i > 0; i--) {
    const j = shuffle[i] % (i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }

  return chars.join('')
}

export default function PasswordGenerator({ onChange, value }) {
  const [copiado, setCopiado] = useState(false)
  const [gerada, setGerada] = useState('')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (value === '') {
      setGerada('')
      setCopiado(false)
    }
  }, [value])

  function handleGerar() {
    const nova = gerarSenha()
    setGerada(nova)
    onChange(nova)
  }

  function handleCopiar() {
    if (!gerada) return
    navigator.clipboard.writeText(gerada).catch(() => {})
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="generator-row">
      <motion.button
        className="generator-btn"
        type="button"
        onClick={handleGerar}
        whileHover={reducedMotion ? {} : { scale: 1.01 }}
        whileTap={reducedMotion ? {} : { scale: 0.97 }}
      >
        Gerar senha segura
      </motion.button>
      {gerada && (
        <motion.button
          className="copy-btn"
          type="button"
          onClick={handleCopiar}
          aria-live="polite"
          whileTap={reducedMotion ? {} : { scale: 0.93 }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={String(copiado)}
              initial={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : 4 }}
              transition={{ duration: 0.15 }}
              style={{ display: 'inline-block' }}
            >
              {copiado ? 'Copiado!' : 'Copiar'}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      )}
    </div>
  )
}
