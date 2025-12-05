"use server";
import getCollection, {FAVS_COLLECTION} from "@/db";
import {Recipe} from "@/types/Recipe";

export default async function favsList() : Promise<Recipe[]>{

    const linksCollection = await getCollection(FAVS_COLLECTION);
    const favs = await linksCollection.find<Recipe>({}).toArray();
    return  favs.map(fav => ({
        ...fav,
        _id: fav.id,
    }));
}