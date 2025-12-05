// components/ResultsList.tsx:
"use client"

import { Recipe } from "@/types/Recipe"
import Link from "next/link";
import addToFavs from "@/lib/addToFavs";
import {useState} from "react";

interface ResultsListProps {
    recipes: Recipe[];
    onSelect: (id: number) => void;
    onFavorite: (recipe: Recipe) => void;
}


export default function ResultsList({recipes, onSelect, onFavorite}: ResultsListProps) {
    const [added, setAdded] = useState<number[]>([])

    async function add(recipe: Recipe) {
        await addToFavs(recipe);
        setAdded(prev => [...prev, recipe.id]);

    }

    if (recipes.length === 0) {
        return (
            <p className="text-center text-gray-500 mt-10">
                No recipes found. Try searching for different ingredients!
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {recipes.map((recipe) => {

                return (
                    <div
                        key={recipe.id}
                        className="bg-white rounded-xl shadow hover:shadow-lg transition">

                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-48 object-cover"/>

                        <div className="p-4">
                            <h3 className="font-semibold text-black text-lg-mb-2">
                                {recipe.title}
                            </h3>

                            <div className="flex gap-3">
                                <Link
                                    href={`/recipe/${recipe.id}`}
                                    className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg text-center hover:bg-orange-600 transition">
                                    View Recipe Details
                                </Link>


                                <button
                                    onClick={() => {
                                        add(recipe)
                                    }}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                                    {added.includes(recipe.id) ? "Added" : "Add to Favorites"}
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}