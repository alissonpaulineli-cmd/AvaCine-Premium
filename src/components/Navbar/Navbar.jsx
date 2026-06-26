import { Film, Menu, X } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link to="/" className={styles.logo} onClick={close}>
          <span><Film size={22} /></span>AvaCine
        </Link>
        <button className={styles.menuBtn} onClick={() => setOpen(!open)} aria-label="Abrir menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`${styles.links} ${open ? styles.open : ''}`}>
          <NavLink to="/" onClick={close}>Início</NavLink>
          <NavLink to="/filmes" onClick={close}>Filmes</NavLink>
          <NavLink to="/snack" onClick={close}>Snack Bar</NavLink>
          <NavLink to="/sobre" onClick={close}>Sobre</NavLink>
        </nav>
      </div>
    </header>
  )
}
