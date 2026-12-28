import { Link } from 'react-router-dom'
import Descargas from '../Descargas'

const planes = [['Fan', 'fan', '4,99 € al mes'], ['Mega Fan', 'megafan', '6,49 € al mes'], ['Mega Fan anual', 'megafan vip', '64,99 € al año']]
const series = [['Death Note', 'death note.jpg'], ['Code Geass', 'code geass.png'], ['Berserk', 'berserk.png'], ['Sword Art Online', 'sao.webp'], ['Tokyo Ghoul', 'tokyo ghoul.webp'], ['Food Wars!', 'food wars.webp']]
const cr = 'https://www.crunchyroll.com/'
const noticias = [
  ['26 dic 2026', 'Black Clover anuncia su temporada final', 'es/news/latest/2026/12/26/black-clover-final-anuncio'],
  ['20 dic 2026', 'Jump Festa 2027: las grandes noticias del evento', 'es-es/news/latest/2026/12/20/noticias-de-jump-festa-2027'],
  ['19 dic 2026', 'My Hero Academia anuncia una nueva película (en inglés)', 'news/latest/2026/12/19/my-hero-academia-new-anime-film-announced-jump-festa-2027'],
  ['15 dic 2026', 'La temporada de anime de invierno 2027', 'es/news/seasonal-lineup/2026/12/15/invierno-2027-anime-crunchyroll'],
]

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Vive el anime sin límites</h1>
          <p>Miles de episodios de tus series favoritas, desde lo más reciente hasta los clásicos.</p>
          <Link className="btn" to="/formulario">Suscribirme</Link>
        </div>
        <div className="hime"><img src="logos/Crunchyroll-Hime.webp" alt="Crunchyroll-Hime, la mascota de Crunchyroll" /></div>
      </section>
      <section>
        <h2>Elige tu plan</h2>
        <div className="planes">
          {planes.map(([nombre, img, precio]) => (
            <Link key={nombre} to="/formulario" state={{ plan: nombre }} className="plan">
              <img src={`plan/${img}.png`} alt={`Plan ${nombre}, ${precio}`} />
              <span className="btn">Elegir {nombre}</span>
            </Link>
          ))}
        </div>
        <p>Precios orientativos según las capturas; confírmalos en la web oficial.</p>
      </section>
      <section>
        <h2>Series destacadas</h2>
        <div className="series">
          {series.map(([t, img]) => <figure key={t}><img src={'animes/' + img} alt={t} loading="lazy" /><figcaption>{t}</figcaption></figure>)}
        </div>
      </section>
      <section>
        <h2>Últimas noticias</h2>
        <div className="dos">
          <a href={cr + 'es-es/news/latest'} target="_blank" rel="noreferrer"><img src="noticias.png" alt="Ir a Crunchyroll Noticias" /></a>
          <ul className="noticias">
            {noticias.map(([f, t, u]) => <li key={u}><a href={cr + u} target="_blank" rel="noreferrer">{t}</a><small>{f}</small></li>)}
          </ul>
        </div>
      </section>
      <Descargas />
    </>
  )
}
