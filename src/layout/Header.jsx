import { NavLink } from "react-router-dom"

function Header() {
  return (
    <header>
      <h1>Recipe Book</h1>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
      </nav>
    </header>
  )
}

export default Header