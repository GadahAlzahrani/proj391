import { redirect } from "next/navigation";
import getRecipeById from "@/lib/getRecieById";
import FullRecipe from "@/components/FullRecipe";


export default async function FullRecipePage({ params }: any) {
    const { id } = await params;

    try {
        const recipe = await getRecipeById(id);
        return <FullRecipe recipe={recipe} />;
    } catch (err) {
        console.error(err);
        return redirect("/");
    }
}
