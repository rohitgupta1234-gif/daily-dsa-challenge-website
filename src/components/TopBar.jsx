import { Link } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'
import Logo from './Logo'

export default function TopBar({ back = false, title }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        {back ? <Link className="icon-button" to="/dashboard" aria-label="Back"><ArrowLeft size={20}/></Link> : <Link to="/" className="brand"><Logo/><span>ABTalks</span></Link>}
        {title && <strong className="top-title">{title}</strong>}
        {!title && <span className="top-spacer" />}
        <button className="icon-button" aria-label="Notifications"><Bell size={19}/><i /></button>
      </div>
    </header>
  )
}
