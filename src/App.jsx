function App() {
  return (
    <>
      <header>
        <h1>Recipe Book</h1>
      </header>

      <main>
        <section>
          <h2>Add New Recipe</h2>

          <form id="recipe-form">
            <label htmlFor="name">Recipe Name</label>
            <input
              id="name"
              type="text"
              minLength={2}
              maxLength={50}
              required
              placeholder="e.g. Lentil Soup"
            />

            <div className="row">
              <div>
                <label htmlFor="category">Category</label>
                <select id="category">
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
                  type="number"
                  min={1}
                  max={600}
                  defaultValue={20}
                  required
                />
              </div>

              <div>
                <label htmlFor="difficulty">Difficulty</label>
                <select id="difficulty">
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>
            </div>

            <label htmlFor="ingredients">Ingredients (comma separated)</label>
            <textarea
              id="ingredients"
              rows={2}
              required
              placeholder="Flour, milk, egg, sugar"
            />

            <button type="submit">Add Recipe</button>
          </form>
        </section>

        <section>
          <h2>
            Recipes (<span id="recipe-count">0</span>)
          </h2>
          <ul id="recipe-list"></ul>
          <p id="empty-message">No recipes yet. Add your first one above.</p>
        </section>
      </main>

      <footer>
        <p>Your recipes are stored in this browser.</p>
      </footer>
    </>
  )
}

export default App