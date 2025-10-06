import { useParams } from "react-router"
import { useEffect, useState } from "react";
import type { Recipe as RecipeType } from "../types/Recipe";

function Recipe() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState<RecipeType | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const getSingleRecipe = async () => {
            try {
                setLoading(true);
                const response = await fetch(`https://dummyjson.com/recipes/${id}`);
                if (response.status !== 200) {
                    return setRecipe(null);
                }
                const data = await response.json();
                setRecipe(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }

        }
        getSingleRecipe();
    }, [id]);

    return (
        <>
            {loading && <p>Recipe is loading ...</p>}

            {!loading && !recipe && <p>No Recipe found</p>}

            {!loading && recipe && <main className="grid grid-cols-2 gap-6">

                <img src={recipe.image} alt={recipe.name} />

                <div className="space-y-2">
                    <h2 className="text-3xl font-bold">{recipe.name}</h2>
                    <p className="text-sm font-medium">{recipe.difficulty}</p>
                    <p className="text-xs font-medium">{recipe.rating}</p>
                    <div>
                        <p className="font-medium mb-2">Ingredients</p>
                        <ol className="list-decimal ps-6">
                            {recipe.ingredients.map((ing, index) => <li key={index}>{ing}</li>)}
                        </ol>
                    </div>
                    <div>
                        <p className="font-medium mb-2">Instructions</p>
                        <ol className="list-decimal ps-6">
                            {recipe.instructions.map((inst, index) => <li key={index}>{inst}</li>)}
                        </ol>
                    </div>
                </div>
            </main>}

        </>
    )
}

export default Recipe;