import RecipeItem from './RecipeItem'

function RecipeList({ recipes, onDelete }) {
  return (
    <ul id="recipe-list">
      {recipes.map((recipe) => (
        <RecipeItem key={recipe.id} recipe={recipe} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default RecipeList