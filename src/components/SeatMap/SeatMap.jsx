import { useMemo, useState } from 'react'
import styles from './SeatMap.module.css'
const rows = ['A','B','C','D','E','F','G']
const columns = Array.from({ length: 10 }, (_, i) => i + 1)
const occupied = new Set(['A3','A4','B7','C2','D5','D6','E8','F1','G9'])
const premium = new Set(['D4','D5','E4','E5','E6','D6'])
const best = 'E5'

export default function SeatMap({ basePrice, onConfirm }) {
  const [selectedSeats, setSelectedSeats] = useState([])
  const [message, setMessage] = useState('Escolha os assentos para continuar.')
  const total = useMemo(() => selectedSeats.reduce((sum, seat) => sum + basePrice + (premium.has(seat) ? 12 : 0), 0), [selectedSeats, basePrice])
  const toggleSeat = (seat) => {
    if (occupied.has(seat)) { setMessage(`O assento ${seat} está indisponível.`); return }
    setSelectedSeats((current) => current.includes(seat) ? current.filter((item)=>item!==seat) : [...current, seat])
    setMessage(premium.has(seat) ? `${seat} é um assento premium com melhor visão.` : `Assento ${seat} atualizado.`)
  }
  const confirm = () => {
    if (!selectedSeats.length) { setMessage('Selecione pelo menos um assento antes de confirmar.'); return }
    onConfirm({ seats: selectedSeats, seatTotal: total })
  }
  return <section className={styles.wrap}>
    <div className={styles.screen}>TELA</div>
    <p className={styles.tip}>Sugestão AvaCine: <strong>{best}</strong> tem a melhor visão da sala.</p>
    <div className={styles.map}>
      {rows.map((row)=><div className={styles.row} key={row}><span className={styles.rowLabel}>{row}</span>{columns.map((col)=>{ const seat=`${row}${col}`; const cls=[styles.seat, occupied.has(seat)?styles.occupied:'', premium.has(seat)?styles.premium:'', selectedSeats.includes(seat)?styles.selected:'', seat===best?styles.best:''].join(' '); return <button key={seat} className={cls} onClick={()=>toggleSeat(seat)} title={seat}>{col}</button>})}</div>)}
    </div>
    <div className={styles.legend}><span><i className={styles.free}></i>Livre</span><span><i className={styles.lPremium}></i>Premium</span><span><i className={styles.lSelected}></i>Selecionado</span><span><i className={styles.lOccupied}></i>Ocupado</span></div>
    <div className={styles.summary}><div><strong>{selectedSeats.length ? selectedSeats.join(', ') : 'Nenhum assento selecionado'}</strong><p>{message}</p></div><div><span>Total</span><b>R$ {total.toFixed(2).replace('.', ',')}</b></div><button className="btn btnPrimary" onClick={confirm}>Confirmar seleção</button></div>
  </section>
}
