import styles from './CartSummary.module.css'
export default function CartSummary({ items, total, onCheckout }) {
  const list = Object.values(items).filter((item) => item.quantity > 0)
  return <aside className={styles.cart}><h2>Seu pedido</h2>{list.length ? list.map((item)=> <p key={item.id}><span>{item.quantity}x {item.name}</span><b>R$ {(item.price*item.quantity).toFixed(2).replace('.', ',')}</b></p>) : <div className={styles.empty}>Nenhum item selecionado.</div>}<div className={styles.total}><span>Total</span><strong>R$ {total.toFixed(2).replace('.', ',')}</strong></div><button className="btn btnPrimary" disabled={!list.length} onClick={onCheckout}>Finalizar pedido</button></aside>
}
