import { CreditCard, QrCode } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import PaymentSummary from '../../components/PaymentSummary/PaymentSummary.jsx'
import styles from './Payment.module.css'

export default function Payment() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [method, setMethod] = useState('Pix')
  const data = state || { type: 'empty', total: 0 }
  const finish = () => navigate('/ingresso', { state: { ...data, method, code: `AVC-${Date.now().toString().slice(-6)}` } })
  return <section className={`container ${styles.page}`}>
    <div className={styles.header}><span className="pill">Pagamento simulado</span><h1>Finalize sua experiência AvaCine</h1><p>Escolha uma forma de pagamento. Nenhuma transação real é realizada.</p></div>
    <div className={styles.layout}><div className={styles.methods}>{['Pix','Crédito','Débito'].map((item)=><button key={item} className={method===item?styles.active:''} onClick={()=>setMethod(item)}>{item==='Pix'?<QrCode/>:<CreditCard/>}<span>{item}</span></button>)}<div className={styles.notice}>{data.type === 'empty' ? 'Nenhuma compra foi enviada para pagamento.' : `Pagamento selecionado: ${method}`}</div><button className="btn btnPrimary" disabled={data.type === 'empty'} onClick={finish}>Finalizar compra</button></div><PaymentSummary data={data} /></div>
  </section>
}
