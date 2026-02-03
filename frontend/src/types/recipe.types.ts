import z from "zod";

// remember to update ENUM_UNIT and ENUM_CATEGORY here when updating in backend/models/recipe.model.js
const unitEnum = z.enum([
  "l",
  "dl",
  "cl",
  "ml",
  "msk",
  "tsk",
  "krm",
  "g",
  "hg",
  "kg",
]);
const categoryEnum = z.enum([
  "Snabbt",
  "Enkelt",
  "Snacks",
  "Storkok",
  "Frukost",
  "Lunch",
  "Middag",
  "Efterrätt",
  "Sött",
  "Dryck",
  "Sallad",
  "Vegetariskt",
  "Veganskt",
]);

const ingredientItem = z.object({
  amount: z.number().min(0.5).optional(),
  unit: unitEnum.optional(),
  name: z.string().min(2).max(50),
  subGroup: z.string().max(100).optional(),
});

const imageObject = z.object({
  URL: z.string(),
  alt: z.string().max(500).optional(),
});

export const recipeDataSchema = z.object({
  title: z.string().min(2).max(100),
  portions: z.number().min(1).max(100).default(4),
  description: z.string().min(5).max(1000),
  time: z.number().min(5).max(1440).optional(),
  categories: z.array(categoryEnum).max(3).optional(),
  ingredients: z.array(ingredientItem).min(1).max(100),
  instructions: z.array(z.string().min(5).max(500)).min(1).max(50),
  image: imageObject.optional(),
});

export const recipeSchema = recipeDataSchema.extend({
  _id: z.string(),
  author: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type RecipeData = z.infer<typeof recipeDataSchema>;
export type Recipe = z.infer<typeof recipeSchema>;

export type CategoryEnum = z.infer<typeof categoryEnum>;
export type UnitEnum = z.infer<typeof unitEnum>;

export type GetRecipesParams = {
  category?: CategoryEnum;
};
