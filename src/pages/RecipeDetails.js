import React from 'react';
import { useState } from 'react';

function RecipeDetails({ recipe }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div>
      {/* Ingredients list */}
      <h2>Ingredients:</h2>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      {/* Cooking procedure */}
      <h2>Cooking Procedure:</h2>
      <ol>
        {recipe.procedure.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      {/* Favorites feature */}
      <button onClick={() => setIsFavorite(!isFavorite)}>
        {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      </button>
    </div>
  );
}

export default RecipeDetails;