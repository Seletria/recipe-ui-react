import Button from '../../../components/Button'

function RecipeItem({ recipe, onDelete, onEdit }) {
  return (
    <li className="flex flex-col items-start gap-4 rounded-lg border border-line bg-page p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:flex-row sm:justify-between">
      <div>
        <h3 className="text-lg font-bold">{recipe.name}</h3>
        <ul className="mt-2 flex flex-wrap gap-2 text-xs text-stone-600">
          <li className="rounded-full border border-line bg-surface px-2.5 py-1">
            {recipe.category}
          </li>
          <li className="rounded-full border border-line bg-surface px-2.5 py-1">
            {recipe.duration} min
          </li>
          <li className="rounded-full border border-line bg-surface px-2.5 py-1">
            {recipe.difficulty}
          </li>
        </ul>
        <p className="mt-2 text-xs font-semibold text-stone-500">Ingredients</p>
        <p className="text-sm text-stone-600">
          {recipe.ingredients.join(', ')}
        </p>
      </div>
      <div className="flex shrink-0 gap-1">
        <Button
          variant="ghost"
          size="sm"
          aria-label={`Edit ${recipe.name}`}
          onClick={() => onEdit(recipe)}
        >
          Edit
        </Button>
        <Button
          variant="ghostDanger"
          size="sm"
          aria-label={`Delete ${recipe.name}`}
          onClick={() => onDelete(recipe.id)}
        >
          Delete
        </Button>
      </div>
    </li>
  )
}

export default RecipeItem