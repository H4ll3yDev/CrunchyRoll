import Descargas from '../Descargas'

const bloques = [
  ['Cómo surgió', 'header crunchy.webp', 'Crunchyroll nació en 2006 como un sitio para ver anime en línea y evolucionó hacia un servicio con licencias oficiales y subtítulos en varios idiomas. Su mascota, Crunchyroll-Hime, es hoy la cara visible de la marca.'],
  ['Un catálogo para explorar', 'crunchy catalogo.webp', 'Se puede navegar por popularidad, estrenos en simulcast, novedades, orden alfabético, géneros y temporadas. Muchos episodios llegan poco después de su emisión en Japón.'],
  ['El camino hacia el éxito', 'crunchy portaada.webp', 'Colabora con estudios de anime y ha ampliado su presencia con producciones propias, manga, tienda, eventos y sus Anime Awards.'],
]
const datos = [['2006', 'año de fundación'], ['+200', 'países y territorios'], ['Sub y dob', 'en varios idiomas']]
const enlaces = [['Web oficial', 'https://www.crunchyroll.com/about'], ['Noticias en YouTube', 'https://www.youtube.com/watch?v=6Mv-RHP7LGY'], ['Netflix, otra opción con anime', 'https://www.netflix.com'], ['Hulu, anime subtitulado y doblado', 'https://www.hulu.com']]

export default function Documentacion() {
  return (
    <>
      <h1>Todo sobre Crunchyroll</h1>
      <p>Una plataforma de streaming dedicada al anime y a la cultura asiática, entre las más populares para los fans.</p>
      <section className="datos">{datos.map(([n, t]) => <div key={n}><strong>{n}</strong>{t}</div>)}</section>
      {bloques.map(([t, img, d]) => (
        <section key={t} className="dos fila">
          <img src={'logos/' + img} alt="" />
          <div><h2>{t}</h2><p>{d}</p></div>
        </section>
      ))}
      <section>
        <h2>Para saber más</h2>
        <div className="datos">{enlaces.map(([t, u]) => <a key={u} href={u} target="_blank" rel="noreferrer">{t}</a>)}</div>
      </section>
      <Descargas />
    </>
  )
}
