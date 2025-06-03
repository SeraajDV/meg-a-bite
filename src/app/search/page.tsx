import RecipeCard from "@/components/recipe-card";
import { getRecipes } from "../actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ s: string | undefined }>;
}) {
  const { s } = await searchParams;

  const capitalizedSearchTerm = s ? s.charAt(0).toUpperCase() + s.slice(1) : "";

  const recipes = await getRecipes(s as string);

  if (!recipes) {
    return (
      <div className="p-2">
        <h1>No recipes found</h1>
      </div>
    );
  }

  const recipe = recipes.meals[0];
  console.log(recipe);

  return (
    <div className="p-4">
      <h1>You searched for: {capitalizedSearchTerm} <span>({recipes.meals.length} results)</span></h1>
      <div className="flex flex-wrap gap-4 justify-center">
        {recipes.meals.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            id={recipe.idMeal}
            tags={recipe.strTags}
            name={recipe.strMeal}
            image={recipe.strMealThumb}
          />
        ))}
      </div>
    </div>
  );
}
