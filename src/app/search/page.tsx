import RecipeCard from "@/components/recipe-card";
import { getRecipes } from "../actions";
import Heading from "@/components/heading";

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
        <Heading>Search recipe</Heading>
        <p>No recipes found</p>
      </div>
    );
  }

  // const recipe = recipes.meals[0];
  // console.log(recipe);

  return (
    <div className="p-2">
      <Heading>Search recipe</Heading>
      <h1>
        You searched for: {capitalizedSearchTerm}{" "}
        <span>({recipes.meals.length} results)</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-4">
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
