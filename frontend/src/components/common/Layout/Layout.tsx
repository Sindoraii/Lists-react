import { Outlet } from 'react-router-dom';
import './Layout.module.css';
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className={styles.title}>
            Lists Implementation
        </span>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
