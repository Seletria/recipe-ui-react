function RecipeItem({ recipe, onDelete, onEdit }) {
  return (
    <li className="recipe">
      <div>
        <h3>{recipe.name}</h3>
        <p className="meta">
          {recipe.category} · {recipe.duration} min · {recipe.difficulty}
        </p>
        <p className="ingredients">{recipe.ingredients.join(', ')}</p>
      </div>
      <div className="recipe-actions">
        <button
          className="edit-btn"
          aria-label={`Edit ${recipe.name}`}
          onClick={() => onEdit(recipe)}
        >
          Edit
        </button>
        <button
          className="delete-btn"
          aria-label={`Delete ${recipe.name}`}
          onClick={() => onDelete(recipe.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default RecipeItem
