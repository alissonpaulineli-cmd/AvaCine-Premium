import styles from './PaymentSummary.module.css'
export default function PaymentSummary({ data }) {
  const snacks = data?.snacks || []
  return <aside className={styles.summary}><h2>Resumo</h2>{data?.movieTitle && <p><span>Filme</span><b>{data.movieTitle}</b></p>}{data?.cinema && <p><span>Cinema</span><b>{data.cinema}</b></p>}{data?.format && <p><span>Sala</span><b>{data.format}</b></p>}{data?.time && <p><span>Horário</span><b>{data.time}</b></p>}{data?.seats?.length > 0 && <p><span>Assentos</span><b>{data.seats.join(', ')}</b></p>}{snacks.length > 0 && <div className={styles.snacks}><span>Snack</span>{snacks.map((item)=><small key={item.id}>{item.quantity}x {item.name}</small>)}</div>}<div className={styles.total}><span>Total</span><strong>R$ {(data?.total || 0).toFixed(2).replace('.', ',')}</strong></div></aside>
}
