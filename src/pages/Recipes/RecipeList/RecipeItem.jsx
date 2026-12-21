import Button from '../../../components/Button'

function RecipeItem({ recipe, onDelete, onEdit }) {
  return (
    <li className="flex flex-col items-start gap-4 rounded-lg border border-line bg-page p-4 sm:flex-row sm:justify-between">
      <div>
        <h3 className="text-base font-bold">{recipe.name}</h3>
        <p className="my-0.5 text-sm text-stone-500">
          {recipe.category} · {recipe.duration} min · {recipe.difficulty}
        </p>
        <p className="mt-1 text-sm text-stone-600">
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