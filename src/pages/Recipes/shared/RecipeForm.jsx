import Button from '../../../components/Button'

const labelClass = 'mt-3 mb-1 block text-sm font-semibold'

const fieldClass =
  'w-full rounded-md border border-stone-300 bg-surface p-2.5 focus:border-brand focus:outline-2 focus:outline-brand/40'

function RecipeForm({ onAdd, form, setForm, submitLabel = 'Add Recipe' }) {
  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const recipe = {
      id: form.id ?? Date.now(),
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
  }

  return (
    <form id="recipe-form" onSubmit={handleSubmit}>
      <label htmlFor="name" className={labelClass}>
        Recipe Name
      </label>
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
        className={fieldClass}
      />

      <div className="flex flex-col sm:flex-row sm:gap-3">
        <div className="sm:flex-1">
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={fieldClass}
          >
            <option>Breakfast</option>
            <option>Main Course</option>
            <option>Soup</option>
            <option>Salad</option>
            <option>Dessert</option>
            <option>Drink</option>
          </select>
        </div>

        <div className="sm:flex-1">
          <label htmlFor="duration" className={labelClass}>
            Duration (min)
          </label>
          <input
            id="duration"
            name="duration"
            type="number"
            min={1}
            max={600}
            required
            value={form.duration}
            onChange={handleChange}
            className={fieldClass}
          />
        </div>

        <div className="sm:flex-1">
          <label htmlFor="difficulty" className={labelClass}>
            Difficulty
          </label>
          <select
            id="difficulty"
            name="difficulty"
            value={form.difficulty}
            onChange={handleChange}
            className={fieldClass}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
      </div>

      <label htmlFor="ingredients" className={labelClass}>
        Ingredients (comma separated)
      </label>
      <textarea
        id="ingredients"
        name="ingredients"
        rows={2}
        required
        placeholder="Flour, milk, egg, sugar"
        value={form.ingredients}
        onChange={handleChange}
        className={`${fieldClass} resize-y`}
      />

      <Button type="submit" className="mt-4">
        {submitLabel}
      </Button>
    </form>
  )
}

export default RecipeForm