import { useState } from 'react'

const emptyForm = {
  name: '',
  category: 'Breakfast',
  duration: 20,
  difficulty: 'Easy',
  ingredients: '',
}

function RecipeForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const recipe = {
      id: Date.now(),
      name: form.name.trim(),
      category: form.category,
      duration: Number(form.duration),
      difficulty: form.difficulty,
      ingredients: form.ingredients
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }

    onAdd(recipe)
    setForm(emptyForm)
  }

  return (
    <form id="recipe-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Recipe Name</label>
      <input
        id="name"
        name="name"
        type="text"
        minLength={2}
        maxLength={50}
        required
        placeholder="e.g. Lentil Soup"
        value={form.name}
        onChange={handleChange}
      />

      <div className="row">
        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Breakfast</option>
            <option>Main Course</option>
            <option>Soup</option>
            <option>Salad</option>
            <option>Dessert</option>
            <option>Drink</option>
          </select>
        </div>

        <div>
          <label htmlFor="duration">Duration (min)</label>
          <input
            id="duration"
            name="duration"
            type="number"
            min={1}
            max={600}
            required
            value={form.duration}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            name="difficulty"
            value={form.difficulty}
            onChange={handleChange}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
      </div>

      <label htmlFor="ingredients">Ingredients (comma separated)</label>
      <textarea
        id="ingredients"
        name="ingredients"
        rows={2}
        required
        placeholder="Flour, milk, egg, sugar"
        value={form.ingredients}
        onChange={handleChange}
      />

      <button type="submit">Add Recipe</button>
    </form>
  )
}

export default RecipeForm