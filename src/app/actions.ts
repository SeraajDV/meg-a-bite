"use server";

const mealSearchUrl = process.env.MEAL_SEARCH_URL;

export async function getRecipes(searchTerm: string) {
  const response = await fetch(`${mealSearchUrl}?s=${encodeURIComponent(searchTerm)}`, { method: "GET" });
  const data = await response.json();
  console.log(data)
  return data.meals;
}