import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Recipes table
  recipes: defineTable({
    title: v.string(),
    description: v.string(),
    ingredients: v.array(v.string()),
    instructions: v.array(v.string()),
    prepTime: v.number(), // in minutes
    imageUrl: v.optional(v.string()),
    clerkId: v.string(), // Clerk user ID of the recipe author
    isPublic: v.boolean(),
  }).index("by_author", ["clerkId"]),

  // Favorites table to track which users have favorited which recipes
  favorites: defineTable({
    clerkId: v.string(), // Clerk user ID of the user who favorited the recipe
    recipeId: v.id("recipes"),
  })
    .index("by_user", ["clerkId"])
    .index("by_recipe_user", ["recipeId", "clerkId"]),
});
