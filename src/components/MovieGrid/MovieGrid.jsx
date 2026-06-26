import MovieCard from '../MovieCard/MovieCard.jsx'
import styles from './MovieGrid.module.css'
export default function MovieGrid({ movies }) {
  if (!movies.length) return <div className={styles.empty}>Nenhum filme encontrado no AvaCine.</div>
  return <div className="grid">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>
}
