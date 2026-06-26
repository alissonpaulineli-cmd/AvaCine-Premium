import styles from './SessionSelector.module.css'
export default function SessionSelector({ cinemas, formats, times, selected, onChange }) {
  return <section className={styles.selector}>
    <div><h3>Cinema</h3><div className={styles.options}>{cinemas.map((cinema)=><button key={cinema} className={selected.cinema===cinema?styles.active:''} onClick={()=>onChange('cinema', cinema)}>{cinema}</button>)}</div></div>
    <div><h3>Formato</h3><div className={styles.options}>{formats.map((format)=><button key={format.id} className={selected.format.id===format.id?styles.active:''} onClick={()=>onChange('format', format)}>{format.label}</button>)}</div></div>
    <div><h3>Horário</h3><div className={styles.options}>{times.map((time)=><button key={time} className={selected.time===time?styles.active:''} onClick={()=>onChange('time', time)}>{time}</button>)}</div></div>
  </section>
}
