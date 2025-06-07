import Heading from "@/components/heading";
import Subheading from "@/components/sub-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import BackButton from "../../components/back-button";
import { getRecipe } from "../actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ i: string | undefined }>;
}) {
  const { i } = await searchParams;

  const recipe = (await getRecipe(i as string)).meals[0] || null;

  if (!recipe) {
    return (
      <div className="p-2">
        <h1>No recipes found</h1>
      </div>
    );
  }

  return (
    <div className="p-4">
      <BackButton />
      <Heading>{recipe.strMeal}</Heading>
      <div className="grid gap-4 lg:grid-cols-2 lg:grid-rows-1">
        <div className="lg:col-start-2 lg:row-start-1">
          <Image
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="mx-auto rounded-md object-cover"
            width={400}
            height={400}
          />
        </div>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <Subheading>Ingredients</Subheading>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-4">
                {Object.keys(recipe)
                  .filter(
                    (key) =>
                      key.startsWith("strIngredient") &&
                      recipe[key as keyof typeof recipe],
                  )
                  .map((key, index) => {
                    const measurementKey = `strMeasure${key.replace(
                      "strIngredient",
                      "",
                    )}`;
                    return (
                      <li key={index}>
                        {recipe[key as keyof typeof recipe]}{" - "}
                        {recipe[measurementKey as keyof typeof recipe]}
                      </li>
                    );
                  })}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>
                <Subheading>Steps</Subheading>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal pl-4">
                {recipe.strInstructions.split("\r\n").map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
