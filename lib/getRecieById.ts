"use server";

export default async function getRecipeById(id: string){
    const apiKey = process.env.API_KEY;

    try {
        const res = await fetch(`https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}&includeNutrition=true`);
        const stepsRes = await fetch(`https://api.spoonacular.com/recipes/${id}/analyzedInstructions?apiKey=${apiKey}`);

        if (!res.ok || !stepsRes.ok) {
            return null;
        }

        const data = await res.json();
        const steps = await stepsRes.json();
        return {
            ...data,
            steps: steps[0].steps
        };


    } catch (err) {
        console.error(err);
        return null;
    }
}
