import { Link } from 'react-router-dom'
import RecipeItem from './RecipeItem'

function RecipeList({ recipes, onDelete, onEdit }) {
  return (
    <>
      <ul id="recipe-list">
        {recipes.map((recipe) => (
          <RecipeItem
            key={recipe.id}
            recipe={recipe}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>

      <Link to="/">Back Home</Link>
    </>
  )
}

export default RecipeList
