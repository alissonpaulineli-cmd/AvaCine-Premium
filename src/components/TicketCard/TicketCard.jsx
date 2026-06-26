import { Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import styles from './TicketCard.module.css'
export default function TicketCard({ data }) {
  const navigate = useNavigate()
  const code = data?.code || `AVC-${Math.floor(100000 + Math.random()*899999)}`
  return <section className={styles.ticket}><div className={styles.left}><span>AvaCine</span><h1>{data?.type === 'snack' ? 'Pedido confirmado' : 'Ingresso digital'}</h1><p>Código da reserva</p><strong>{code}</strong><div className={styles.qr}><i></i><i></i><i></i><i></i></div></div><div className={styles.right}>{data?.movieTitle && <p><span>Filme</span>{data.movieTitle}</p>}{data?.cinema && <p><span>Cinema</span>{data.cinema}</p>}{data?.format && <p><span>Sala</span>{data.format}</p>}{data?.time && <p><span>Horário</span>{data.time}</p>}{data?.seats?.length > 0 && <p><span>Assentos</span>{data.seats.join(', ')}</p>}{data?.snacks?.length > 0 && <p><span>Snack Bar</span>{data.snacks.map(i=>`${i.quantity}x ${i.name}`).join(' • ')}</p>}<p><span>Total</span>R$ {(data?.total || 0).toFixed(2).replace('.', ',')}</p><button className="btn btnPrimary" onClick={()=>navigate('/')}><Home size={18}/>Voltar para Home</button></div></section>
}
