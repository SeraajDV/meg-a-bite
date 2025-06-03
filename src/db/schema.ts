import { pgTable, serial, text, varchar, integer, timestamp, boolean } from 'drizzle-orm/pg-core';
import { createSelectSchema, createInsertSchema, createUpdateSchema } from 'drizzle-zod';

// Recipe
export const recipes = pgTable('recipes', {
  id: serial('id').primaryKey(),
  ownerId: varchar('owner_id', { length: 255 }),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  prepTime: integer('prep_time'), // in minutes
  cookTime: integer('cook_time'), // in minutes
  servings: integer('servings'),
  createdAt: timestamp('created_at').defaultNow(),
  isPublic: boolean('is_public').default(false),
});

export const recipeSelectSchema = createSelectSchema(recipes);
export const recipeInsertSchema = createInsertSchema(recipes);
export const recipeUpdateSchema = createUpdateSchema(recipes);

// Ingredients
export const ingredients = pgTable('ingredients', {
  id: serial('id').primaryKey(),
  recipeId: integer('recipe_id').references(() => recipes.id),
  name: varchar('name', { length: 255 }).notNull(),
  amount: varchar('amount', { length: 100 }),
  unit: varchar('unit', { length: 50 }),
});

export const ingredientsSelectSchema = createSelectSchema(ingredients);
export const ingredientsInsertSchema = createInsertSchema(ingredients);
export const ingredientsUpdateSchema = createUpdateSchema(ingredients);

// Steps
export const steps = pgTable('steps', {
  id: serial('id').primaryKey(),
  recipeId: integer('recipe_id').references(() => recipes.id),
  stepNumber: integer('step_number').notNull(),
  instruction: text('instruction').notNull(),
});

export const stepsSelectSchema = createSelectSchema(steps);
export const stepsInsertSchema = createInsertSchema(steps);
export const stepsUpdateSchema = createUpdateSchema(steps);

// Tags
export const tags = pgTable('tags', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
});

export const tagsSelectSchema = createSelectSchema(tags);
export const tagsInsertSchema = createInsertSchema(tags);
export const tagsUpdateSchema = createUpdateSchema(tags);

// Recipe Tags
export const recipeTags = pgTable('recipe_tags', {
  id: serial('id').primaryKey(),
  recipeId: integer('recipe_id').references(() => recipes.id),
  tagId: integer('tag_id').references(() => tags.id),
});

export const recipeTagsSelectSchema = createSelectSchema(recipeTags);
export const recipeTagsInsertSchema = createInsertSchema(recipeTags);
export const recipeTagsUpdateSchema = createUpdateSchema(recipeTags);