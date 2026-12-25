import { useState } from 'react'
import { useLocalStorage } from '../../hooks/use-local-storage'
import Modal from '../../components/Modal'
import RecipeList from './RecipeList'
import CreateRecipeForm from './CreateRecipeForm'
import EditRecipeForm from './EditRecipeForm'
import Button from '../../components/Button'
import Card from '../../components/Card'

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
      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Recipes ({recipes.length})</h2>
          <Button
            type="button"
            className="inline-flex items-center gap-2"
            onClick={() => setIsModalOpen(true)}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 5v14m-7-7h14" />
            </svg>
            Add New Recipe
          </Button>
        </div>
        <RecipeList
          recipes={recipes}
          onDelete={handleDelete}
          onEdit={setEditingRecipe}
        />
        {recipes.length === 0 && (
          <div id="empty-message" className="py-10 text-center">
            <svg
              aria-hidden="true"
              className="mx-auto mb-3 size-10 text-stone-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 7.5C10.7 6.5 8.7 6 5 6v12c3.7 0 5.7.5 7 1.5m0-12C13.3 6.5 15.3 6 19 6v12c-3.7 0-5.7.5-7 1.5m0-12v12" />
              <path d="M8 9h1.5M8 12h2" />
            </svg>
            <h3 className="text-base font-semibold">No recipes yet</h3>
            <p className="mt-1 text-sm text-stone-500">
              Add your first recipe using the button above.
            </p>
          </div>
        )}
      </Card>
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
