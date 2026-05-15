import { useState } from 'react'
<<<<<<< HEAD
import zxcvbn from 'zxcvbn'
import PasswordInput from './components/PasswordInput'
=======
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import zxcvbn from 'zxcvbn'
import PasswordInput from './components/PasswordInput'
import StrengthBar from './components/StrengthBar'
import DiagnosticCard from './components/DiagnosticCard'
import AttacksCard from './components/AttacksCard'
import SuggestionsCard from './components/SuggestionsCard'
import PrivacyBadge from './components/PrivacyBadge'
import CriteriaChecklist from './components/CriteriaChecklist'
import PasswordGenerator from './components/PasswordGenerator'
import PwnedCheck from './components/PwnedCheck'
import EntropyDisplay from './components/EntropyDisplay'
import BackgroundScene from './components/BackgroundScene'
>>>>>>> master
import './App.css'

function labelForca(score) {
  if (score <= 1) return 'Fraca'
  if (score <= 3) return 'Média'
  return 'Forte'
}

<<<<<<< HEAD
function App() {
  const [password, setPassword] = useState('')

  const result = password ? zxcvbn(password) : null
  const label = result ? labelForca(result.score) : null

  return (
=======
function traduzirTempo(tempo) {
  return tempo
    .replace('less than a second', 'menos de 1 segundo')
    .replace('seconds', 'segundos').replace('second', 'segundo')
    .replace('minutes', 'minutos').replace('minute', 'minuto')
    .replace('hours', 'horas').replace('hour', 'hora')
    .replace('days', 'dias').replace('day', 'dia')
    .replace('months', 'meses').replace('month', 'mês')
    .replace('years', 'anos').replace('year', 'ano')
    .replace('centuries', 'séculos')
}

function App() {
  const [password, setPassword] = useState('')
  const [pwnedStatus, setPwnedStatus] = useState('idle')
  const reducedMotion = useReducedMotion()

  const result = password ? zxcvbn(password) : null
  const label = result ? labelForca(result.score) : null
  const tempoQuebra = result
    ? traduzirTempo(result.crack_times_display.offline_slow_hashing_1e4_per_second)
    : null

  const cardVariants = {
    initial:  { opacity: 0, y: reducedMotion ? 0 : 8 },
    animate:  { opacity: 1, y: 0 },
    exit:     { opacity: 0, y: reducedMotion ? 0 : -4 },
  }
  const cardTransition = { duration: 0.2, ease: 'easeOut' }

  return (
    <>
    <BackgroundScene />
>>>>>>> master
    <main className="app">
      <header className="app-header">
        <h1>Password Security Checker</h1>
        <p className="subtitle">Verifique a segurança da sua senha instantaneamente</p>
      </header>
<<<<<<< HEAD
      <PasswordInput value={password} onChange={setPassword} />
      {label && (
        <p className="strength-label" data-strength={label}>{label}</p>
      )}
    </main>
=======
      <PrivacyBadge />
      <PasswordInput value={password} onChange={setPassword} onClear={() => setPassword('')} />
      <PasswordGenerator onChange={setPassword} value={password} />
      <CriteriaChecklist password={password} />
      <StrengthBar score={result ? result.score : null} label={label} />
      <AnimatePresence mode="wait">
        {label && (
          <motion.p
            key={label}
            className="strength-label"
            data-strength={label}
            initial={{ opacity: 0, x: reducedMotion ? 0 : -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {label} — seria quebrada em <strong>{tempoQuebra}</strong>
          </motion.p>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {password && (
          <motion.div key="pwned" variants={cardVariants} initial="initial" animate="animate" exit="exit" transition={cardTransition}>
            <PwnedCheck password={password} onStatusChange={setPwnedStatus} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {result && (
          <motion.div key="entropy" variants={cardVariants} initial="initial" animate="animate" exit="exit" transition={cardTransition}>
            <EntropyDisplay result={result} password={password} pwnedClean={pwnedStatus === 'safe'} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {result && (
          <motion.div key="diagnostic" variants={cardVariants} initial="initial" animate="animate" exit="exit" transition={cardTransition}>
            <DiagnosticCard result={result} password={password} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {result && result.score <= 3 && (
          <motion.div key="attacks" variants={cardVariants} initial="initial" animate="animate" exit="exit" transition={cardTransition}>
            <AttacksCard password={password} result={result} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {result && (
          <motion.div key="suggestions" variants={cardVariants} initial="initial" animate="animate" exit="exit" transition={cardTransition}>
            <SuggestionsCard password={password} result={result} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
    </>
>>>>>>> master
  )
}

export default App
