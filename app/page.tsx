"use client"

import { useState } from "react"
import IngredientSearch from "@/components/IngredientSearch";
import ResultsList from "@/components/ResultsList";
import { Recipe } from "@/types/Recipe";

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

// for RecipeDetails (Gadah)
  const handleSelect = (id:number) => {
    console.log("Selected Recipe ID:", id);
  };







// for FavoriteRecipe (Sarah)
  const handleFavorite = (recipe: Recipe) => {
    console.log("Favorite Recipe:", recipe);
  };

  return (
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mt-6 mb-10">
          Find Recipes by Ingredients
        </h1>

        <IngredientSearch onResults={setRecipes} />

        <ResultsList
            recipes={recipes}
            onSelect={handleSelect}
            onFavorite={handleFavorite}
        />
      </main>
  );
}