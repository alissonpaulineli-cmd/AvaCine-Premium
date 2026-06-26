import { Ticket } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './BannerCarousel.module.css'

export default function BannerCarousel({ movies }) {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const movie = movies[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % movies.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [movies.length])

  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.92), rgba(0,0,0,.52), rgba(0,0,0,.94)), url(${movie.banner})`
      }}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className="pill">{movie.category}</span>

          <h1>{movie.title}</h1>

          <p>{movie.synopsis}</p>

          <div className={styles.info}>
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

            <button
              className="btn btnGhost"
              onClick={() => navigate(`/filmes/${movie.id}`)}
            >
              Ver detalhes
            </button>
          </div>
        </div>

        <button
          className={styles.poster}
          onClick={() => navigate(`/filmes/${movie.id}`)}
        >
          <img
            src={movie.poster}
            alt={`Pôster de ${movie.title}`}
          />
        </button>
      </div>

      <div className={styles.dots}>
        {movies.map((item, i) => (
          <button
            key={item.id}
            className={i === index ? styles.active : ''}
            onClick={() => setIndex(i)}
            aria-label={`Ir para ${item.title}`}
          />
        ))}
      </div>
    </section>
  )
}