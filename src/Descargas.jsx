const tiendas = [
  ['Google Play', 'PlayStore', 'https://play.google.com/store/apps/details?id=com.crunchyroll.crunchyroid&hl=es'],
  ['App Store', 'Apple', 'https://apps.apple.com/es/app/crunchyroll/id329913454'],
  ['Otros dispositivos', 'Crunchyroll', 'https://www.crunchyroll.com/es/devices/'],
]
import Icono from './Icono'

export default function Descargas() {
  return (
    <section className="apps">
      <h2>Llévate el anime contigo</h2>
      <div>{tiendas.map(([n, i, u]) => <a key={n} className="btn" href={u} target="_blank" rel="noreferrer"><Icono n={i} />{n}</a>)}</div>
    </section>
  )
}
