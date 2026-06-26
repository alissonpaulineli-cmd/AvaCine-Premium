import { Search } from 'lucide-react'
import styles from './SearchBar.module.css'
export default function SearchBar({ value, onChange }) {
  return <label className={styles.search}><Search size={19}/><input value={value} onChange={(e)=>onChange(e.target.value)} placeholder="Pesquisar filme..." /></label>
}
