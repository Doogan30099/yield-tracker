import { NavLink } from 'react-router-dom'




interface HeaderProps {
    title: string
    links: { path: string, label: string }[]
}


export default function Header({ title, links }: HeaderProps) {
  return (

<header className="header">
  <div className="header-title">
    <h1>{title}</h1>
  </div>
  <div className="header-nav">
    {links.map(link => (
      <NavLink key={link.path} to={link.path} end>{link.label}</NavLink>
    ))}
  </div>
</header>
  )
}

