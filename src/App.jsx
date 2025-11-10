import React, { useState } from "react";
import RecipeCard from "./components/RecipeCard.jsx";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    if (!query) return;
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await res.json();
      console.log(data);
      if (data.meals) {
        setRecipes(data.meals);
        setError("");
      } else {
        setError("No recipes found!");
        setRecipes([]);
      }
    } catch {
      setError("Something Wrong");
    }
  };
  return (
    <div>
      <div className="app">
        <h1>Recipe Finder</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter a dish name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={fetchRecipes}>Search</button>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="recipe-list">
          {recipes.map((item) => (
            <RecipeCard key={item.idMeal} recipe={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
