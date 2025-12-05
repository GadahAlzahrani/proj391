"use server"

export default async function searchRecipes(ingredients: string) {
    if (!ingredients) {
        return { error: "No ingredients entered."};
    }

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API Key is Missing.");
        return {error: "Server configuration error."}
    }

    const endpoint = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(ingredients)}&number=20&ranking=2&ignorePantry=true&apiKey=${apiKey}`;

    try {
        const res = await fetch(endpoint, {cache: "no-store"});

        if (!res.ok) {
            console.error("Failed to fetch recipes from spoonacular.");
            return {error: "Failed to fetch recipes. Please try again later."}
        }

        const data = await res.json();
        return data;
    } catch (e) {
        console.error("Error fetching recipes:", e);
        return {error: "An unexpected error occurred."};
    }
}