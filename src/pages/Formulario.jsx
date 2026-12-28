import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'

const ENDPOINT = '' // URL https de tu servidor. Vacío = modo demostración.

const campos = {
  'Datos de suscripción': [
    ['nombre', 'Nombre', { required: true, autoComplete: 'given-name' }],
    ['apellidos', 'Apellidos', { required: true, autoComplete: 'family-name' }],
    ['direccion', 'Dirección', { required: true, placeholder: 'Calle, número, piso' }],
    ['ciudad', 'Ciudad', { required: true }],
    ['nif', 'NIF (opcional)', { pattern: '[0-9]{8}[A-Za-z]', title: '8 números y una letra' }],
    ['telefono', 'Teléfono (opcional)', { type: 'tel' }],
  ],
  'Datos de usuario': [['mail', 'Correo electrónico', { type: 'email', required: true }]],
}

export default function Formulario() {
  const plan = useLocation().state?.plan ?? 'Fan'
  const [estado, setEstado] = useState('')

  async function enviar(e) {
    e.preventDefault()
    if (!ENDPOINT) return setEstado('Formulario válido. Es una demostración: no se ha enviado ningún dato.')
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: new FormData(e.target) })
      if (!r.ok) throw new Error()
      setEstado('Suscripción enviada.')
    } catch {
      setEstado('No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  return (
    <form className="texto" onSubmit={enviar}>
      <h1>Suscríbete</h1>
      <label>Plan
        <select name="plan" defaultValue={plan}><option>Fan</option><option>Mega Fan</option><option>Mega Fan anual</option></select>
      </label>
      {Object.entries(campos).map(([grupo, lista]) => (
        <fieldset key={grupo}>
          <legend>{grupo}</legend>
          {lista.map(([name, label, props]) => <label key={name}>{label}<input name={name} {...props} /></label>)}
        </fieldset>
      ))}
      <label className="check"><input type="checkbox" required /> <span>Acepto las <Link to="/aviso">condiciones</Link></span></label>
      <button className="btn">Suscribirme</button>
      <p role="status">{estado}</p>
    </form>
  )
}
