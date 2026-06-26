import { useMemo, useState } from 'react'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import MovieGrid from '../../components/MovieGrid/MovieGrid.jsx'
import { movies } from '../../data/movies.js'
import styles from './Movies.module.css'

export default function Movies() {
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => movies.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()) || movie.genre.toLowerCase().includes(search.toLowerCase())), [search])
  return <section className={`container ${styles.page}`}>
    <div className={styles.hero}><span className="pill">Catálogo</span><h1>Escolha seu próximo filme</h1><p>Cards com pôster correto, nota, duração, classificação e navegação para detalhes ou compra.</p><SearchBar value={search} onChange={setSearch} /></div>
    <MovieGrid movies={filtered} />
  </section>
}
