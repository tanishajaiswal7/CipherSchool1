import React from 'react'
import styles from './Navbar.module.css'
import { FiSave, FiSun, FiMoon } from 'react-icons/fi'

export default function Navbar({ onSave, theme, setTheme, title, setTitle }) {
  return (
    <div className={styles.navbar}>
      <div className={styles.left}>
        <div className={styles.logo}>CipherStudio</div>
        <input className={styles.title} value={title} onChange={e => setTitle(e.target.value)} />
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} onClick={onSave} title="Save"><FiSave /></button>
        <button className={styles.iconBtn} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle theme">
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </div>
  )
}
