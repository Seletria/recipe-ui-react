# Recipe Book

A small recipe manager built with React and Tailwind CSS. Add, edit and delete recipes in a modal form; everything is saved in your browser, so your recipes are still there after a refresh.

This project is a rewrite of my earlier vanilla JavaScript version, [recipe-ui](https://github.com/Seletria/recipe-ui). I rebuilt it to learn React fundamentals (components, props, state, controlled forms, custom hooks, routing) and Tailwind CSS.

## Features

- Add a new recipe with name, category, duration, difficulty and ingredients
- Edit an existing recipe in the same form, pre-filled with its current values
- Delete a recipe after a confirmation prompt
- Recipes persist in `localStorage` (two sample recipes are shown on the first visit)
- Client-side routing: Home, Recipes and a 404 page
- Form validation using native HTML constraints (`required`, `minLength`, `min`/`max`)
- Accessible modal (`role="dialog"`, closes with the Escape key or by clicking the backdrop) and descriptive `aria-label`s on the Edit and Delete buttons
- Responsive layout, from mobile to desktop

## Tech stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS 4](https://tailwindcss.com/) (via the `@tailwindcss/vite` plugin)
- ESLint

## Getting started

Requirements: a current LTS version of [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/Seletria/recipe-ui-react.git
cd recipe-ui-react
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Create a production build in `dist/`     |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint                               |

## Project structure

```
src/
├── components/          # Reusable UI: Button, Card, Modal
├── hooks/
│   └── use-local-storage.js   # Custom hook: state synced with localStorage
├── layout/              # Header (navigation), Footer and the page layout
├── pages/
│   ├── Home.jsx
│   ├── NotFound.jsx
│   └── Recipes/
│       ├── index.jsx            # Page: owns the recipes state
│       ├── CreateRecipeForm.jsx
│       ├── EditRecipeForm.jsx
│       ├── RecipeList/          # RecipeList and RecipeItem
│       └── shared/              # RecipeForm shared by create and edit
├── App.jsx              # Routes
└── main.jsx
```

## Implementation notes

- **State lives in the `Recipes` page.** The list, the add modal and the edit modal all depend on the same data, so it is kept in their closest common parent and passed down through props.
- **`useLocalStorage` custom hook.** It reads the saved value lazily on the first render, writes it back in a `useEffect` whenever it changes, and falls back to the initial value if the stored data is missing or corrupted.
- **One form for create and edit.** `RecipeForm` is a controlled form that receives its values and setter from `CreateRecipeForm` or `EditRecipeForm`. Closing a modal unmounts its form, so the form state resets on its own.
- **Reusable styled components.** `Button` (with `variant` and `size` props) and `Card` replace repeated Tailwind class lists. Design tokens (brand colour, page background and so on) are defined once with Tailwind's `@theme`.
- **Deployment.** The app is deployed on Netlify and redeploys automatically on every push to `main`. `public/_redirects` rewrites all routes to `index.html` so React Router pages still work on a direct visit or a refresh.

**Live demo:** https://recipino-name.netlify.app

![Recipe Book screenshot](docs/screenshot.png)