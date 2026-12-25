import { NavLink } from 'react-router-dom'

function linkClass({ isActive }) {
  return `font-semibold hover:text-brand ${isActive ? 'text-brand' : 'text-stone-600'
    }`
}

function Header() {
  return (
    <header className="border-b border-line bg-surface p-5">
      <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4">
        <h1 className="text-[1.4rem] font-bold">Recipe Book</h1>
        <nav className="flex gap-4">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/recipes" className={linkClass}>
            Recipes
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header