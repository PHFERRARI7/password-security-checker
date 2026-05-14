import { useState } from 'react'

export default function PasswordInput({ value, onChange }) {
  const [visivel, setVisivel] = useState(false)

  return (
    <div className="password-input-wrapper">
      <input
        type={visivel ? 'text' : 'password'}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Digite sua senha..."
        className="password-input"
        aria-label="Senha"
      />
      <button
        type="button"
        onClick={() => setVisivel(v => !v)}
        className="password-toggle"
        aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
      >
        {visivel ? 'Ocultar' : 'Mostrar'}
      </button>
    </div>
  )
}
