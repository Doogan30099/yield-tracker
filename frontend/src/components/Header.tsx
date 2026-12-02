import { NavLink } from 'react-router-dom'

export default function Header() {
  return (

<header className="header">
  <div className="header-title">
    <h1>Trim Department</h1>
    <p>Track your harvest yields efficiently</p>
  </div>
  <div className="header-nav">
    <NavLink to="/">Home</NavLink>
    <NavLink to="/trim/harvests">Harvests</NavLink>
    <NavLink to="/trim/data">Trim Data</NavLink>
    <NavLink to="/trim/supplies">Supplies</NavLink>
    <NavLink to="/trim/trends">Trends</NavLink>
  </div>
</header>
  )
}

