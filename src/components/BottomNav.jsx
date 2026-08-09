import { Home, Flame, UserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function BottomNav() {
  const { pathname } = useLocation()
  return <nav className="bottom-nav">
    <Link className={pathname === '/dashboard' ? 'active' : ''} to="/dashboard"><Home size={19}/><span>Home</span></Link>
    <Link className={pathname === '/day/12' ? 'active' : ''} to="/day/12"><Flame size={19}/><span>Challenge</span></Link>
    <button onClick={() => alert('Profile is mocked for the hackathon demo.')}><UserRound size={19}/><span>Profile</span></button>
  </nav>
}
