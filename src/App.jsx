import { useState } from 'react'
import zxcvbn from 'zxcvbn'
import PasswordInput from './components/PasswordInput'
import './App.css'

function labelForca(score) {
  if (score <= 1) return 'Fraca'
  if (score <= 3) return 'Média'
  return 'Forte'
}

function App() {
  const [password, setPassword] = useState('')

  const result = password ? zxcvbn(password) : null
  const label = result ? labelForca(result.score) : null

  return (
    <main className="app">
      <header className="app-header">
        <h1>Password Security Checker</h1>
        <p className="subtitle">Verifique a segurança da sua senha instantaneamente</p>
      </header>
      <PasswordInput value={password} onChange={setPassword} />
      {label && (
        <p className="strength-label" data-strength={label}>{label}</p>
      )}
    </main>
  )
}

export default App
