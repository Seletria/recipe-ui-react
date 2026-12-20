import { useState } from 'react'
import RecipeForm from './shared/RecipeForm'

function recipeToForm(recipe) {
  return {
    id: recipe.id,
    name: recipe.name,
    category: recipe.category,
    duration: recipe.duration,
    difficulty: recipe.difficulty,
    ingredients: recipe.ingredients.join(', '),
  }
}

function EditRecipeForm({ recipe, onSave }) {
  const [form, setForm] = useState(() => recipeToForm(recipe))

  return (
    <RecipeForm
      form={form}
      setForm={setForm}
      onAdd={onSave}
      submitLabel="Save Changes"
    />
  )
}

export default EditRecipeForm
