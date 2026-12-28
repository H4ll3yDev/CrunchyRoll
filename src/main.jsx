import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Documentacion from './pages/Documentacion'
import Formulario from './pages/Formulario'
import Aviso from './pages/Aviso'
import './styles.css'
import Icono from './Icono'

const redes = { Facebook: 'facebook.com/Crunchyroll', TwitterX: 'x.com/Crunchyroll', Instagram: 'instagram.com/crunchyroll', Tiktok: 'tiktok.com/@crunchyroll', Youtube: 'youtube.com/user/crunchyroll' }

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <header className="top">
      <Link to="/" className="logo"><img src="logos/crunchy_logo 2.png" alt="Crunchyroll" /></Link>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/documentacion">Documentación</NavLink>
        <NavLink to="/aviso">Aviso legal</NavLink>
        <NavLink to="/formulario" className="cta">Suscribirme</NavLink>
      </nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/documentacion" element={<Documentacion />} />
        <Route path="/formulario" element={<Formulario />} />
        <Route path="/aviso" element={<Aviso />} />
        <Route path="*" element={<Inicio />} />
      </Routes>
    </main>
    <footer>
      {Object.entries(redes).map(([n, u]) => <a key={n} href={'https://' + u} target="_blank" rel="noreferrer" aria-label={n === 'TwitterX' ? 'X' : n}><Icono n={n === 'Facebook' ? 'FacebookCircle' : n} /></a>)}
      <p>© 2026 Proyecto inspirado en Crunchyroll, sin afiliación oficial.</p>
    </footer>
  </HashRouter>
)
