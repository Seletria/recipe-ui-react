import { useState } from 'react'
import RecipeList from './RecipeList'
import RecipeForm from './RecipeForm'

const initialRecipes = [
  {
    id: 1,
    name: 'Lentil Soup',
    category: 'Soup',
    duration: 30,
    difficulty: 'Easy',
    ingredients: ['Red lentils', 'Onion', 'Carrot', 'Salt'],
  },
  {
    id: 2,
    name: 'Pancakes',
    category: 'Breakfast',
    duration: 20,
    difficulty: 'Medium',
    ingredients: ['Flour', 'Milk', 'Egg', 'Sugar'],
  },
]
const emptyForm = {
  name: '',
  category: 'Breakfast',
  duration: 20,
  difficulty: 'Easy',
  ingredients: '',
}
function Recipes() {
  const [recipes, setRecipes] = useState(initialRecipes)
  const [newRecipeForm, setNewRecipeForm] = useState(emptyForm)

  function handleAdd(recipe) {
    setRecipes([recipe, ...recipes])
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this recipe?')) return
    setRecipes(recipes.filter((recipe) => recipe.id !== id))
  }

  return (
    <>
      <section>
        <h2>Add New Recipe</h2>
        <RecipeForm onAdd={handleAdd} form={newRecipeForm} setForm={setNewRecipeForm} />
      </section>
      <section>
        <h2>Recipes ({recipes.length})</h2>
        <RecipeList recipes={recipes} onDelete={handleDelete} />
        {recipes.length === 0 && (
          <p id="empty-message">No recipes yet. Add your first one above.</p>
        )}
      </section>
    </>
  )
}

export default Recipes