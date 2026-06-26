import { Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import styles from './MovieCard.module.css'

export default function MovieCard({ movie }) {
  const navigate = useNavigate()
  return (
    <article className={styles.card}>
      <button className={styles.posterBtn} onClick={() => navigate(`/filmes/${movie.id}`)} aria-label={`Ver detalhes de ${movie.title}`}>
        <img src={movie.poster} alt={`Pôster de ${movie.title}`} />
      </button>
      <div className={styles.content}>
        <span className={styles.category}>{movie.category}</span>
        <h3>{movie.title}</h3>
        <p>{movie.genre} • {movie.duration}</p>
        <div className={styles.meta}>
          <span><Star size={15} fill="currentColor" /> {movie.score}</span>
          <span className={styles.rating}>{movie.rating}</span>
        </div>
        <div className={styles.actions}>
          <button className="btn btnPrimary" onClick={() => navigate(`/sessoes/${movie.id}`)}>Comprar</button>
          <button className="btn btnGhost" onClick={() => navigate(`/filmes/${movie.id}`)}>Detalhes</button>
        </div>
      </div>
    </article>
  )
}
