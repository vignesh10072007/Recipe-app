import { useState } from "react";

const recipesData = [
  {
    id: 1,
    name: "Chicken Biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    category: "Dinner",
    ingredients: ["Rice", "Chicken", "Onion", "Spices"],
    procedure: [
      "Cook rice",
      "Cook chicken with spices",
      "Mix together",
      "Serve hot",
    ],
  },
  {
    id: 2,
    name: "Masala Dosa",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921",
    category: "Breakfast",
    ingredients: ["Rice batter", "Potato", "Onion"],
    procedure: [
      "Prepare batter",
      "Cook dosa",
      "Add potato filling",
      "Serve",
    ],
  },
  {
    id: 3,
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    category: "Dessert",
    ingredients: ["Flour", "Chocolate", "Sugar", "Eggs"],
    procedure: [
      "Mix ingredients",
      "Bake",
      "Cool",
      "Serve",
    ],
  },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipesData.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍴 Recipe App</h1>

      <input
        type="text"
        placeholder="Search recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
            }}
          >
            <img
              src={recipe.image}
              alt={recipe.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2>{recipe.name}</h2>
            <p>
              <strong>Category:</strong> {recipe.category}
            </p>

            <h3>Ingredients</h3>
            <ul>
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Procedure</h3>
            <ol>
              {recipe.procedure.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;