"use server";
import { Recipe } from "@/types/Recipe";
import getCollection, {FAVS_COLLECTION} from "@/db";

export default async function removeFromFavs(recipe: Recipe){


    const linksCollection = await getCollection(FAVS_COLLECTION);
    const data = await linksCollection.find(
        {id: recipe.id,
        }).toArray();
    if (data.length > 0) {
        const res = await linksCollection.deleteMany({id: recipe.id});
        if (!res.acknowledged) {
            throw new Error("DB insert failed")
        }

    }
    else {

    }


}