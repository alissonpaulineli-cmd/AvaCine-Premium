import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SnackCard from '../../components/SnackCard/SnackCard.jsx'
import CartSummary from '../../components/CartSummary/CartSummary.jsx'
import { snacks } from '../../data/snacks.js'
import styles from './SnackBar.module.css'

export default function SnackBar() {
  const [cart, setCart] = useState({})
  const navigate = useNavigate()
  const add = (snack) => setCart((current) => ({ ...current, [snack.id]: { ...snack, quantity: (current[snack.id]?.quantity || 0) + 1 } }))
  const remove = (id) => setCart((current) => {
    const item = current[id]
    if (!item) return current
    if (item.quantity <= 1) { const copy = { ...current }; delete copy[id]; return copy }
    return { ...current, [id]: { ...item, quantity: item.quantity - 1 } }
  })
  const total = useMemo(() => Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])
  const checkout = () => navigate('/pagamento', { state: { type: 'snack', snacks: Object.values(cart), total } })
  return <section className={`container ${styles.page}`}>
    <div className={styles.hero}><span className="pill">Snack Bar</span><h1>Combos para completar a sessão</h1><p>Adicione pipoca, bebidas, doces e combos ao pedido. O total é atualizado em tempo real.</p></div>
    <div className={styles.layout}><div className={styles.products}>{snacks.map((snack) => <SnackCard key={snack.id} snack={snack} quantity={cart[snack.id]?.quantity || 0} onAdd={add} onRemove={remove} />)}</div><CartSummary items={cart} total={total} onCheckout={checkout} /></div>
  </section>
}
