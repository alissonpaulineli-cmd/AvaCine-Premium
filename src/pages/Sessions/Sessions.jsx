import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SessionSelector from '../../components/SessionSelector/SessionSelector.jsx'
import SeatMap from '../../components/SeatMap/SeatMap.jsx'
import { movies } from '../../data/movies.js'
import { baseTicketPrice, cinemas, formats, times } from '../../data/sessions.js'
import styles from './Sessions.module.css'

export default function Sessions() {
  const { id } = useParams()
  const navigate = useNavigate()
  const movie = movies.find((item) => item.id === id) || movies[0]
  const [selected, setSelected] = useState({ cinema: cinemas[0], format: formats[0], time: times[0] })
  const price = useMemo(() => baseTicketPrice + selected.format.extra, [selected.format])
  const update = (field, value) => setSelected((current) => ({ ...current, [field]: value }))
  const confirmSeats = ({ seats, seatTotal }) => {
    navigate('/pagamento', { state: { type: 'ticket', movieTitle: movie.title, cinema: selected.cinema, format: selected.format.label, time: selected.time, seats, total: seatTotal } })
  }
  return <section className={`container ${styles.page}`}>
    <div className={styles.header}><img src={movie.poster} alt={`Pôster de ${movie.title}`} /><div><span className="pill">Compra de ingresso</span><h1>{movie.title}</h1><p>Escolha cinema, formato, horário e finalize no mapa inteligente de assentos.</p></div></div>
    <SessionSelector cinemas={cinemas} formats={formats} times={times} selected={selected} onChange={update} />
    <SeatMap basePrice={price} onConfirm={confirmSeats} />
  </section>
}
