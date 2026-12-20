import { Link } from 'react-router-dom'

function Home() {
  return (
    <section>
      <h2>Welcome to Recipe Book</h2>
      <p>Organize and discover your favorite recipes.</p>
      <Link to="/recipes">View Recipes</Link>
    </section>
  )
}

export default Home
