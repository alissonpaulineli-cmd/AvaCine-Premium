import { useLocation } from 'react-router-dom'
import TicketCard from '../../components/TicketCard/TicketCard.jsx'
import styles from './Ticket.module.css'
export default function Ticket(){const { state } = useLocation(); return <section className={`container ${styles.page}`}><TicketCard data={state || { total: 0, type: 'empty' }} /></section>}
