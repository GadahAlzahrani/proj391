"use client"

import { useState } from "react";
import searchRecipes from "@/lib/searchRecipes";
import { Recipe } from "@/types/Recipe";

interface IngredientSearchProps {
    onResults: (recipes: Recipe[]) => void;
}

export default function IngredientSearch({ onResults }: IngredientSearchProps) {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const res: any = await searchRecipes(text);
        setLoading(false);

        if (res?.error) {
            setError(res.error);
            return;
        }

        onResults(res);
        setText("");
    };

    return (
        <div className="w-full max-w-xl mx-auto mt-6">
            <form onSubmit={handleSubmit} className="flex gap-3">
                <input type="text" placeholder="e.g. egg, cheese, lettuce (seperated by commas)" value={text}
                       onChange={(e) => setText(e.target.value)}
                       className="flex-1 p-3 border border-gray-300 rounded-xl shadow-sm" />

                <button type="submit" disabled={loading}
                        className="px-5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition">
                    {loading? "Searching..." : "Search"} </button>

            </form> {error && ( <p className="text-red-600 mt-3 border border-red-400 p-2 rounded-md bg-red-50"> {error} </p>
        )}
        </div>
    );
}