import { Outlet } from 'react-router-dom'
import './Layout.css'

function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <span className="layout-title">Lists Implementation</span>
      </header>
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
