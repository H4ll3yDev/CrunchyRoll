const secciones = [
  ['Sobre este sitio', 'Es un proyecto educativo inspirado en Crunchyroll. No está afiliado, patrocinado ni aprobado por Crunchyroll, LLC.'],
  ['Términos de uso', 'Puedes navegar por el sitio para uso personal y no comercial. No está permitido usarlo para actividades ilícitas, intentar dañar su funcionamiento ni presentarlo como un servicio oficial.'],
  ['Propiedad intelectual', 'Las marcas, logotipos, personajes, carteles y capturas pertenecen a sus respectivos propietarios. Se muestran con fines ilustrativos y eso no concede permiso para reutilizarlos.'],
  ['Privacidad', 'El formulario pide nombre, apellidos, dirección, ciudad y correo; el NIF y el teléfono son opcionales. En modo demostración no se envían ni se guardan.'],
  ['Tus derechos', 'En la Unión Europea, el RGPD te permite pedir acceso, rectificación, supresión, limitación, portabilidad u oponerte al tratamiento de tus datos. También puedes reclamar ante la Agencia Española de Protección de Datos.'],
  ['Cookies', 'El código de este proyecto no crea cookies propias. La fuente tipográfica se carga desde Google Fonts, por lo que tu navegador se conecta a los servidores de Google.'],
  ['Enlaces externos', 'Los enlaces a tiendas, redes y noticias llevan a sitios de terceros con sus propias condiciones. No controlamos su contenido.'],
  ['Precios y suscripciones', 'Los planes y precios son ilustrativos y pueden haber cambiado. Aquí no se cobra nada ni se contrata ningún servicio.'],
  ['Menores', 'Los menores de edad deben contar con el permiso de su padre, madre o tutor antes de facilitar datos.'],
]
const ir = i => document.getElementById('s' + i).scrollIntoView()

export default function Aviso() {
  return (
    <>
      <h1>Aviso legal</h1>
      <p>Actualizado el 28 de diciembre de 2026.</p>
      <div className="legal">
        <aside>{secciones.map(([t], i) => <button key={t} onClick={() => ir(i)}>{t}</button>)}</aside>
        <div>
          {secciones.map(([t, d], i) => <section key={t} id={'s' + i}><h2>{t}</h2><p>{d}</p></section>)}
          <p>Condiciones oficiales: <a href="https://www.crunchyroll.com/tos">términos</a> y <a href="https://www.crunchyroll.com/privacy">privacidad</a> de Crunchyroll.</p>
        </div>
      </div>
    </>
  )
}
