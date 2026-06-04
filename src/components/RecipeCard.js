import React from 'react';
import { useState } from 'react';

function RecipeCard({ recipe }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div>
      <img src={recipe.image} alt={recipe.name} />
      <h2>{recipe.name}</h2>

      {/* Category filters */}
      {recipe.categories.map((category) => (
        <span key={category}>{category} &bull;</span>
      ))}

      {/* Ingredients list */}
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      {/* Cooking procedure */}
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

export default RecipeCard;