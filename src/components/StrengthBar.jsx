<<<<<<< HEAD
export default function StrengthBar() {
  return <></>
=======
import { motion, useReducedMotion } from 'framer-motion'

function getCor(score) {
  if (score <= 1) return '#e53e3e'
  if (score <= 3) return '#d69e2e'
  return '#38a169'
}

const barVariants = {
  idle: (custom) => ({
    width: custom.largura,
    backgroundColor: custom.cor,
    filter: 'brightness(1)',
  }),
  forte: (custom) => ({
    width: custom.largura,
    backgroundColor: custom.cor,
    filter: ['brightness(1)', 'brightness(1.35)', 'brightness(1)'],
  }),
}

export default function StrengthBar({ score, label }) {
  const reducedMotion = useReducedMotion()
  const largura = score != null ? `${(score / 4) * 100}%` : '0%'
  const cor = score != null ? getCor(score) : 'transparent'

  const springTransition = reducedMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 180, damping: 22 }

  return (
    <div
      className="strength-bar-track"
      role="progressbar"
      aria-valuenow={score ?? 0}
      aria-valuemin={0}
      aria-valuemax={4}
      aria-label={label ? `Força da senha: ${label}` : 'Força da senha'}
    >
      <motion.div
        className="strength-bar-fill"
        variants={barVariants}
        custom={{ largura, cor }}
        animate={score === 4 ? 'forte' : 'idle'}
        transition={{
          width: springTransition,
          backgroundColor: springTransition,
          filter: reducedMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeInOut' },
        }}
      />
    </div>
  )
>>>>>>> master
}
