import z from "zod";
import { ENUM_UNIT, ENUM_CATEGORY } from "../../models/recipe.model.js";

const ingredientItem = z.object({
  amount: z.number().min(0.5).optional(),
  unit: z.enum(ENUM_UNIT).optional(),
  name: z.string().min(2).max(50),
  subGroup: z.string().max(100).optional(),
});

const imageObject = z.object({
  URL: z.string(),
  alt: z.string().max(500).optional(),
});

export const recipeSchema = z.object({
  title: z.string().min(2).max(100),
  portions: z.number().min(1).max(100).default(4),
  description: z.string().min(5).max(1000),
  time: z.number().min(5).max(1440).optional(),
  categories: z.array(z.enum(ENUM_CATEGORY)).max(3).optional(),
  ingredients: z.array(ingredientItem).min(1).max(100),
  instructions: z.array(z.string().min(5).max(500)).min(1).max(50),
  image: imageObject.optional(),
});
