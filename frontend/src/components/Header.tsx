import { Link } from 'react-router-dom'

export default function Header() {
  return (

<header className="header">
  <div className="header-title">
    <h1>Trim Department</h1>
    <p>Track your harvest yields efficiently</p>
  </div>
  <div className="header-nav">
    <Link to="/">Home</Link>
    <Link to="/trim/harvests">Harvests</Link>
    <Link to="/trim/data">Trim Data</Link>
    <Link to="/trim/supplies">Supplies</Link>
    <Link to="/trim/trends">Trends</Link>
  </div>
</header>
  )
}

