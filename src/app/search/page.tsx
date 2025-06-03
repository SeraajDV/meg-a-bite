import { getRecipes } from "../actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ s: string | undefined }>;
}) {
  const { s } = await searchParams;

  if (!s) {
    return (
      <div className="p-2">
        <h1>Search Page...</h1>
      </div>
    );
  }
  const recipes = await getRecipes(s as string);
  console.log(recipes);

  return (
    <div className="p-2">
      <h1>Search Page</h1>
    </div>
  );
}
