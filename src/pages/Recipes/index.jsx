import { useState } from 'react'
import Modal from '../../components/Modal'
import RecipeList from './RecipeList'
import CreateRecipeForm from './CreateRecipeForm'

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

function Recipes() {
  const [recipes, setRecipes] = useState(initialRecipes)
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleAdd(recipe) {
    setRecipes([recipe, ...recipes])
    setIsModalOpen(false)
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this recipe?')) return
    setRecipes(recipes.filter((recipe) => recipe.id !== id))
  }

  return (
    <>
      <section>
        <div className="section-header">
          <h2>Recipes ({recipes.length})</h2>
          <button type="button" onClick={() => setIsModalOpen(true)}>
            Add New Recipe
          </button>
        </div>
        <RecipeList recipes={recipes} onDelete={handleDelete} />
        {recipes.length === 0 && (
          <p id="empty-message">No recipes yet. Add your first one above.</p>
        )}
      </section>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Recipe"
      >
        <CreateRecipeForm onAdd={handleAdd} />
      </Modal>
    </>
  )
}

export default Recipes
