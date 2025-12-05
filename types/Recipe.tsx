export type Ingredient = {
    id: number;
    name: string;
    original: string;
}
export type Recipe = {
    id: number;
    title: string;
    image: string;
    extendedIngredients: Ingredient[];
    instructions: string;
}