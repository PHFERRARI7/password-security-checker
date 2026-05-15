import { motion, useReducedMotion } from 'framer-motion'

const CRITERIOS = [
  { label: 'Mínimo de 12 caracteres',  test: p => p.length >= 12 },
  { label: 'Letra maiúscula (A–Z)',     test: p => /[A-Z]/.test(p) },
  { label: 'Letra minúscula (a–z)',     test: p => /[a-z]/.test(p) },
  { label: 'Número (0–9)',              test: p => /\d/.test(p) },
  { label: 'Símbolo (!@#$%...)',        test: p => /[^a-zA-Z0-9]/.test(p) },
]

export default function CriteriaChecklist({ password }) {
  const reducedMotion = useReducedMotion()
  if (!password) return null

  return (
    <ul className="criteria-list" aria-label="Critérios de força da senha">
      {CRITERIOS.map(({ label, test }, index) => {
        const atendido = test(password)
        return (
          <motion.li
            key={label}
            className={`criteria-item${atendido ? ' criteria-item--ok' : ''}`}
            initial={{ opacity: 0, x: reducedMotion ? 0 : -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.045, duration: 0.18 }}
          >
            <span className="criteria-icon" aria-hidden="true">
              {atendido ? '✓' : '○'}
            </span>
            {label}
          </motion.li>
        )
      })}
    </ul>
  )
}
