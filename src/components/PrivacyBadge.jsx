<<<<<<< HEAD
export default function PrivacyBadge() {
  return <></>
=======
const IconeCadeado = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1C9.24 1 7 3.24 7 6v2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6c0-2.76-2.24-5-5-5zm0 2c1.65 0 3 1.35 3 3v2H9V6c0-1.65 1.35-3 3-3zm0 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>
  </svg>
)

export default function PrivacyBadge() {
  return (
    <p className="privacy-badge">
      <IconeCadeado />
      Sua senha nunca sai do seu navegador. Nenhum dado é coletado.
    </p>
  )
>>>>>>> master
}
