"use server";
import { Recipe } from "@/types/Recipe";
import getCollection, {FAVS_COLLECTION} from "@/db";

export default async function addToFavs(recipe: Recipe){


    const linksCollection = await getCollection(FAVS_COLLECTION);
    const data = await linksCollection.find(
        {id: recipe.id,
        }).toArray();
    if (data.length > 0) {

        // throw new Error("Your chosen alias already exists");
    }
    else {
        const res = await linksCollection.insertOne({...recipe});
        if (!res.acknowledged) {
            throw new Error("DB insert failed")
        }
    }


}