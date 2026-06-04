import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";

/* ---------------- HOME PAGE ---------------- */

function Home() {
  const navigate = useNavigate();

  // ✅ remember last search using localStorage
  const [search, setSearch] = useState(
    () => localStorage.getItem("lastSearch") || "pizza"
  );

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecipes = async (query) => {
    setLoading(true);

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const data = await res.json();
    setRecipes(data.meals || []);

    setLoading(false);
  };

  // load initial data
  useEffect(() => {
    fetchRecipes(search);
  }, []);

  const handleSearch = () => {
    localStorage.setItem("lastSearch", search);
    fetchRecipes(search);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-4">
        🍴 Recipe Explorer
      </h1>

      {/* SEARCH */}
      <div className="flex justify-center gap-2 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-64"
          placeholder="Search recipes..."
        />

        <button
          onClick={handleSearch}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recipes.map((meal) => (
            <div
              key={meal.idMeal}
              onClick={() => navigate(`/recipe/${meal.idMeal}`)}
              className="bg-white rounded-xl shadow cursor-pointer hover:scale-105 transition overflow-hidden"
            >
              <img
                src={meal.strMealThumb}
                className="h-36 w-full object-cover"
              />
              <div className="p-2">
                <h3 className="font-semibold text-sm">
                  {meal.strMeal}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- DETAILS PAGE ---------------- */

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeal = async () => {
      setLoading(true);

      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );

      const data = await res.json();
      setMeal(data.meals ? data.meals[0] : null);

      setLoading(false);
    };

    fetchMeal();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;

  if (!meal) return <p className="p-6">Recipe not found 😢</p>;

  return (
    <div className="p-6">

      {/* ✅ FIXED BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-200 px-3 py-1 rounded"
      >
        ⬅ Back
      </button>

      <h1 className="text-3xl font-bold mb-4">
        {meal.strMeal}
      </h1>

      <img
        src={meal.strMealThumb}
        className="w-80 rounded-xl mb-4"
      />

      <h2 className="text-xl font-semibold mb-2">
        🥗 Ingredients
      </h2>

      <ul className="list-disc ml-6 mb-4">
        {Array.from({ length: 20 }).map((_, i) => {
          const ing = meal[`strIngredient${i + 1}`];
          const measure = meal[`strMeasure${i + 1}`];

          return ing ? (
            <li key={i}>
              {ing} - {measure}
            </li>
          ) : null;
        })}
      </ul>

      <h2 className="text-xl font-semibold mb-2">
        📖 Instructions
      </h2>

      <p className="leading-relaxed">
        {meal.strInstructions}
      </p>
    </div>
  );
}

/* ---------------- ROUTES ---------------- */

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipe/:id" element={<RecipeDetails />} />
    </Routes>
  );
}