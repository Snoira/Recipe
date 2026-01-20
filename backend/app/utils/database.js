import { isValidObjectId } from "mongoose";
import Recipe from "../models/recipe.model.js";

export const findAuthorizedRecipe = async (recipeId, userId) => {
  if (!isValidObjectId(recipeId)) {
    throw new Error("Invalid recipe ID");
  }
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new Error("Recipe not found");
  }
  if (recipe.author.toString() !== userId) {
    throw new Error("Unauthorized");
  }
  return recipe;
};
