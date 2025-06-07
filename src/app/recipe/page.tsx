import { getRecipe } from "../actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ i: string | undefined }>;
}) {
  const { i } = await searchParams;

  const recipe = (await getRecipe(i as string)).meals[0] || null;
  console.log(recipe);

  if (!recipe) {
    return (
      <div className="p-2">
        <h1>No recipes found</h1>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1>{recipe.strMeal}</h1>
      <h2>Ingredients</h2>
      <ul className="list-disc pl-4">
        {Object.keys(recipe)
          .filter(
            (key) =>
              key.startsWith("strIngredient") &&
              recipe[key as keyof typeof recipe],
          )
          .map((key, index) => (
            <li key={index}>{recipe[key as keyof typeof recipe]}</li>
          ))}
      </ul>
      <h2>Steps</h2>
      <ol className="list-decimal pl-4">
        {recipe.strInstructions.split("\r\n").map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
