"use client"
import { useState } from "react";

export default function FullRecipe({ recipe }: any) {
    if (!recipe) {
        return (
            <p className="text-center text-red-500 mt-10">Recipe not found.</p>
        );
    }

    const [cookingMode, setCookingMode] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [copiedInst, setCopiedInst] = useState(false);
    const steps = recipe.steps || [];

    const difficulty = (() => {
        const count = recipe.extendedIngredients.length;

        if (count <= 4) return "Easy";
        if (count <= 10) return "Medium";
        else return "Hard";
    })();

    const readyInMinutes = recipe.readyInMinutes;
    const servings = recipe.servings;

    let calories = null;
    let protein = null;
    let fat = null;
    let carbs = null;

    if (recipe.nutrition && recipe.nutrition.nutrients) {
        const nutrients = recipe.nutrition.nutrients;

        calories = nutrients.find((n: any) => n.name === "Calories")?.amount;
        protein = nutrients.find((n: any) => n.name === "Protein")?.amount;
        fat = nutrients.find((n: any) => n.name === "Fat")?.amount;
        carbs = nutrients.find((n: any) => n.name === "Carbohydrates")?.amount;
    }

    if (cookingMode) {
        return (
            <div className="max-w-xl mx-auto p-6 text-center">
                <h1 className="text-3xl font-bold mb-6">
                    {recipe.title}
                </h1>

                <p className="text-gray-700 mb-6 text-lg">
                    Step {currentStep+1} of {steps.length}
                </p>

                <div className="bg-gray-100 rounded-lg p-6 text-xl leading-relaxed shadow">
                    {steps[currentStep]?.step}
                </div>

                <div className="flex justify-center gap-4 mt-6">
                    <button className="px-4 py-2 bg-gray-300 rounded disabled:opacity-40" disabled= {currentStep === 0} onClick={() => setCurrentStep((prev) => prev - 1)}>
                        Previous
                    </button>

                    <button
                        className="px-4 py-2 bg-orange-500 text-white rounded"
                        onClick={() => {
                            if (currentStep < steps.length - 1) {
                                setCurrentStep((prev) => prev + 1);
                            } else {
                                setCookingMode(false);
                                setCurrentStep(0);
                            }
                        }} >
                        {currentStep === steps.length - 1 ? "Finish" : "Next"}
                    </button>

                </div>

                <button
                    className="mt-6 text-red-500 underline"
                    onClick={() => {
                        setCookingMode(false);
                        setCurrentStep(0);
                    }}
                >
                    Exit Instructions
                </button>
            </div>
        );
    }

    const copyInstructions = () => {
        const text = recipe.steps.map((s: any) => s.step).join("\n");
        navigator.clipboard.writeText(text);

        setCopiedInst(true);
        setTimeout(() => setCopiedInst(false), 2000);
    };


    return (
        <div className="max-w-3xl mx-auto p-6">

            <h1 className="text-4xl font-bold mb-4 text-gray-900">{recipe.title}</h1>
            <div className="flex gap-6 text-gray-700 mb-4">
                <p><span className="font-semibold">{readyInMinutes}</span> mins</p>
                <p>Serves <span className="font-semibold">{servings}</span></p>
            </div>
            <p className="text-gray-600 mb-4">
                Difficulty: <span className="font-semibold">{difficulty}</span>
            </p>


            <div className="bg-gray-100 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-semibold mb-2">Nutrition</h3>
                <div className="grid grid-cols-2 gap-2 text-gray-700">
                    <p>Calories: <span className="font-semibold">{calories ?? "N/A"}</span></p>
                    <p>Protein: <span className="font-semibold">{protein ?? "N/A"} g</span></p>
                    <p>Fat: <span className="font-semibold">{fat ?? "N/A"} g</span></p>
                    <p>Carbs: <span className="font-semibold">{carbs ?? "N/A"} g</span></p>
                </div>
            </div>
            <div className="w-full overflow-hidden rounded-xl shadow">
                <img src={recipe.image} alt={recipe.title} className="w-full rounded-xl mb-6"/>
            </div>


            <h2 className="text-xl font-semibold mt-4 mb-2">
                Ingredients
            </h2>

            <ol className="list-disc list-inside pl-4">
                {recipe.extendedIngredients.map((ingredient: any, index: number) => (
                    <li key={index}>{ingredient.original}</li>
                ))}
            </ol>

            <br/>

            <button
                className="mb-6 px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
                onClick={() => setCookingMode(true)} >
                Instruction
            </button>
            <div className="flex gap-3 mb-4">
                <button
                    onClick={copyInstructions}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    {copiedInst ? "Copied!" : "Copy Instructions"}
                </button>
            </div>

        </div>
    );
}
