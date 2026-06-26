import { X } from 'lucide-react'
import styles from './TrailerModal.module.css'

export default function TrailerModal({ movie, onClose }) {
  if (!movie) return null
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <section className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Fechar trailer"><X /></button>
        <h2>{movie.title}</h2>
        {movie.trailerUrl ? (
          <iframe src={movie.trailerUrl} title={`Trailer de ${movie.title}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <div className={styles.empty}>
            <strong>Trailer em breve</strong>
            <p>Este filme ainda não possui trailer disponível no AvaCine.</p>
          </div>
        )}
      </section>
    </div>
  )
}
