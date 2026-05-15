<<<<<<< HEAD
import { useState } from 'react'

export default function PasswordInput({ value, onChange }) {
  const [visivel, setVisivel] = useState(false)
=======
import { useState, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function PasswordInput({ value, onChange, onClear }) {
  const [visivel, setVisivel] = useState(false)
  const reducedMotion = useReducedMotion()
  const inputRef = useRef(null)

  function handleClear() {
    onClear()
    inputRef.current?.focus()
  }
>>>>>>> master

  return (
    <div className="password-input-wrapper">
      <input
<<<<<<< HEAD
=======
        ref={inputRef}
>>>>>>> master
        type={visivel ? 'text' : 'password'}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Digite sua senha..."
        className="password-input"
        aria-label="Senha"
      />
<<<<<<< HEAD
      <button
=======
      <AnimatePresence>
        {value.length > 0 && (
          <motion.button
            type="button"
            className="clear-btn"
            onClick={handleClear}
            aria-label="Limpar senha"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.7 }}
            transition={{ duration: 0.15 }}
            whileTap={reducedMotion ? {} : { scale: 0.85 }}
          >
            ×
          </motion.button>
        )}
      </AnimatePresence>
      <motion.button
>>>>>>> master
        type="button"
        onClick={() => setVisivel(v => !v)}
        className="password-toggle"
        aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
<<<<<<< HEAD
      >
        {visivel ? 'Ocultar' : 'Mostrar'}
      </button>
=======
        whileTap={reducedMotion ? {} : { scale: 0.93 }}
      >
        {visivel ? 'Ocultar' : 'Mostrar'}
      </motion.button>
>>>>>>> master
    </div>
  )
}
