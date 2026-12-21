import RecipeItem from './RecipeItem'

function RecipeList({ recipes, onDelete, onEdit }) {
  return (
    <ul id="recipe-list" className="space-y-3">
      {recipes.map((recipe) => (
        <RecipeItem
          key={recipe.id}
          recipe={recipe}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default RecipeList
