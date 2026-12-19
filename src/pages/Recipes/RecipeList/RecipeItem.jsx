function RecipeItem({ recipe, onDelete }) {
  return (
    <li className="recipe">
      <div>
        <h3>{recipe.name}</h3>
        <p className="meta">
          {recipe.category} · {recipe.duration} min · {recipe.difficulty}
        </p>
        <p className="ingredients">{recipe.ingredients.join(', ')}</p>
      </div>
      <button
        className="delete-btn"
        aria-label={`Delete ${recipe.name}`}
        onClick={() => onDelete(recipe.id)}
      >
        Delete
      </button>
    </li>
  )
}

export default RecipeItem