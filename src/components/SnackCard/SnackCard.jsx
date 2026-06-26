import styles from './SnackCard.module.css'
export default function SnackCard({ snack, quantity, onAdd, onRemove }) {
  return <article className={styles.card}><div className={styles.emoji}>{snack.emoji}</div><div><span>{snack.category}</span><h3>{snack.name}</h3><p>{snack.description}</p><strong>R$ {snack.price.toFixed(2).replace('.', ',')}</strong><div className={styles.controls}><button onClick={() => onRemove(snack.id)}>-</button><b>{quantity}</b><button onClick={() => onAdd(snack)}>+</button></div></div></article>
}
