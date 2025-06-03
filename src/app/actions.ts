"use server";

import { MealsResponse } from "@/types/meal";

const mealSearchUrl = process.env.MEAL_SEARCH_URL;
const mealLookupUrl = process.env.MEAL_LOOKUP_URL;

export async function getRecipes(searchTerm: string): Promise<MealsResponse> {
  const response = await fetch(
    `${mealSearchUrl}?s=${encodeURIComponent(searchTerm)}`,
    { method: "GET" },
  );
  const data = await response.json();
  console.log(data);
  return data;
}

export async function getRecipe(id: string): Promise<MealsResponse> {
  const response = await fetch(`${mealLookupUrl}?i=${encodeURIComponent(id)}`, {
    method: "GET",
  });
  const data = await response.json();
  return data;
}
