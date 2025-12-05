"use client";
import removeFromFavs from "@/lib/removeFromFavs";
import favsList from "@/lib/favsList";
import {useEffect, useState} from "react";
import Link from "next/link";
import {redirect} from "next/navigation";
import {Recipe} from "@/types/Recipe";

export default function FavsPage() {
    const [list, setList] = useState<Recipe[]>([]);
    useEffect(() => {
        async function get() {
            try {
                const list = await favsList();
                setList(list);

            } catch (e) {
                console.log(e);
                return redirect("/");

            }
        }

        get();
    }, [])

    async function remove(recipe: Recipe) {
        removeFromFavs(recipe)
        setList(prev => prev.filter(r => r.id !== recipe.id))
    }


    return (

        <>
            <h1 className="text-4xl font-bold text-center mt-6 mb-10">
                Favorite Recipes
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

                {
                    list.map((recipe: Recipe) =>
                        (
                            <div key={recipe.id} className="bg-white rounded-xl shadow hover:shadow-lg transition ">
                                <img
                                    src={recipe.image}
                                    alt={recipe.title}
                                    className="w-full h-48 object-cover"/>
                                <div className="p-4" key={recipe.id}>
                                    <h3 className="font-semibold text-black text-lg-mb-2">
                                        {recipe.title}
                                    </h3>

                                    <div className="flex gap-3" key={recipe.id}>
                                        <Link
                                            href={`/recipe/${recipe.id}`}
                                            className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg text-center hover:bg-orange-600 transition">
                                            View Recipe Details
                                        </Link>


                                        <button
                                            onClick={() => {
                                                remove(recipe)
                                            }}
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                }
            </div>
        </>
    );

}