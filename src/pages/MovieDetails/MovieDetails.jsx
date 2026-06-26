import { Ticket } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { movies } from '../../data/movies.js'
import styles from './MovieDetails.module.css'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const movie = movies.find((item) => item.id === id)

  if (!movie) {
    return (
      <section className="container">
        <h1>Filme não encontrado</h1>
      </section>
    )
  }

  return (
    <section className={styles.page}>
      <div
        className={styles.banner}
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.95), rgba(0,0,0,.55), rgba(0,0,0,.9)), url(${movie.banner})`
        }}
      >
        <div className={`container ${styles.inner}`}>
          <img
            src={movie.poster}
            alt={`Pôster de ${movie.title}`}
          />

          <div>
            <span className="pill">{movie.category}</span>

            <h1>{movie.title}</h1>

            <p>{movie.synopsis}</p>

            <div className={styles.meta}>
              <span>⭐ {movie.score}</span>
              <span>{movie.duration}</span>
              <span>{movie.rating}</span>
              <span>{movie.genre}</span>
            </div>

            <div className={styles.actions}>
              <button
                className="btn btnPrimary"
                onClick={() => navigate(`/sessoes/${movie.id}`)}
              >
                <Ticket size={18} />
                Comprar ingresso
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.details}`}>
        <article>
          <h2>Sinopse</h2>
          <p>{movie.synopsis}</p>
        </article>

        <article>
          <h2>Direção</h2>
          <p>{movie.director}</p>
        </article>

        <article>
          <h2>Elenco</h2>
          <p>{movie.cast.join(', ')}</p>
        </article>

        <article>
          <h2>Horários</h2>
          <p>13:20 • 15:50 • 18:40 • 21:30</p>
        </article>
      </div>
    </section>
  )
}