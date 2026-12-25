import Card from '../components/Card'

function Home() {
  return (
    <>
      <Card className="py-10 text-center sm:px-10 sm:py-12">
        <div className="mx-auto max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-brand">
            Welcome to Recipe Book
          </h2>
          <p className="mt-3 text-stone-600">
            Organize and discover your favorite recipes.
          </p>
        </div>
      </Card>
      <Card>
        <h2 className="mb-4 text-center text-xl font-bold text-brand-dark">
          Your recipes, your way
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-lg border border-line border-t-2 border-t-accent bg-page p-4 text-center">
            <h3 className="mb-2 font-semibold text-brand-dark">Create and edit</h3>
            <p className="text-sm leading-relaxed text-stone-600">
              Add recipes or update them whenever you like.
            </p>
          </article>
          <article className="rounded-lg border border-line border-t-2 border-t-accent bg-page p-4 text-center">
            <h3 className="mb-2 font-semibold text-brand-dark">See the details</h3>
            <p className="text-sm leading-relaxed text-stone-600">
              Check category, cooking time, difficulty, and ingredients.
            </p>
          </article>
          <article className="rounded-lg border border-line border-t-2 border-t-accent bg-page p-4 text-center">
            <h3 className="mb-2 font-semibold text-brand-dark">
              Saved automatically
            </h3>
            <p className="text-sm leading-relaxed text-stone-600">
              Your recipes stay saved in this browser.
            </p>
          </article>
        </div>
      </Card>
    </>
  )
}

export default Home

