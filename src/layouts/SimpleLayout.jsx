import { Outlet } from 'react-router-dom'
import './SimpleLayout.css'

export function SimpleLayout() {
  return (
    <div className="simple-layout">
      <Outlet />
    </div>
  )
}
