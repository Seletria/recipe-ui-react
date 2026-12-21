import { useState } from 'react'
import { useLocalStorage } from '../../hooks/use-local-storage'
import Modal from '../../components/Modal'
import RecipeList from './RecipeList'
import CreateRecipeForm from './CreateRecipeForm'
import EditRecipeForm from './EditRecipeForm'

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
  const [recipes, setRecipes] = useLocalStorage('recipes', initialRecipes)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState(null)

  function handleAdd(recipe) {
    setRecipes([recipe, ...recipes])
    setIsModalOpen(false)
  }

  function handleUpdate(updatedRecipe) {
    setRecipes(
      recipes.map((recipe) =>
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe,
      ),
    )
    setEditingRecipe(null)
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
        <RecipeList
          recipes={recipes}
          onDelete={handleDelete}
          onEdit={setEditingRecipe}
        />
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
      {Boolean(editingRecipe) &&
        <Modal
          isOpen={true}
          onClose={() => setEditingRecipe(null)}
          title="Edit Recipe"
        >
          <EditRecipeForm
            key={editingRecipe.id}
            recipe={editingRecipe}
            onSave={handleUpdate}
          />
        </Modal>
      }
    </>
  )
}

export default Recipes
