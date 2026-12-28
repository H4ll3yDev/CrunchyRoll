export default function Icono({ n }) {
  return <i className="icono" aria-hidden="true" style={{ '--i': `url("${import.meta.env.BASE_URL}icons/${n}.svg")` }} />
}
