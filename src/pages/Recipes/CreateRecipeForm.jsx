import { useState } from 'react';
import { emptyForm } from './shared/empty-form';
import RecipeForm from './shared/RecipeForm';

function CreateRecipeForm({ onAdd }) {
  const [newRecipeForm, setNewRecipeForm] = useState(emptyForm)

  return <RecipeForm form={newRecipeForm} setForm={setNewRecipeForm} onAdd={onAdd} />
}

export default CreateRecipeForm;