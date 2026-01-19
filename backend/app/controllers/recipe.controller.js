import { ZodError, prettifyError } from "zod";
import { isValidObjectId } from "mongoose";

import Recipe from "../models/recipe.model.js";
import Logger from "../utils/logger.js";
import { recipeSchema } from "../lib/zod/recipe.schema.js";

// TODO:
// centraliserad error hantering? middleware?
// vidare normalisering av data,  t.ex amount+enhet(volym,vikt i ml,g) och liknande.
// bryta ut funktioner

const capitalizeFirstLetter = (string) => {
  const firstLetter = string.charAt(0).toUpperCase();
  const restOfString = string.slice(1).toLowerCase();
  return firstLetter + restOfString;
};

const formatValues = (values) => {
  values.title = capitalizeFirstLetter(values.title);
  for (const ingredient of values.ingredients) {
    if (ingredient.name) {
      ingredient.name = capitalizeFirstLetter(ingredient.name);
    }
    if (ingredient.subGroup) {
      ingredient.subGroup = ingredient.subGroup.toLowerCase();
    }
  }

  return values;
};

const isAuthor = (recipe, userId) => {
  return recipe.author.toString() === userId;
};

const findAuthorizedRecipe = async (recipeId, userId) => {
  if (!isValidObjectId(recipeId)) {
    throw new Error("Invalid recipe ID");
  }
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new Error("Recipe not found");
  }
  if (!isAuthor(recipe, userId)) {
    throw new Error("Unauthorized");
  }
  return recipe;
};

export async function createRecipe(req, res) {
  const author = req.userId;
  try {
    if (!author) {
      return res.status(400).json({ message: "Missing author" });
    }
    if (!req.body) {
      return res.status(400).json({ message: "Missing recipe data" });
    }

    const recipeInputs = recipeSchema.parse(req.body);
    const formattedRecipe = formatValues(recipeInputs);

    const newRecipe = await Recipe.create({ ...formattedRecipe, author });
    if (!newRecipe) {
      return res.status(500).json({ message: "Failed to create recipe" });
    }

    return res.status(201).json(newRecipe);
  } catch (error) {
    if (error instanceof ZodError) {
      const prettyError = prettifyError(error);
      Logger.error("Validation error in createRecipe: \n", prettyError);
      return res.status(400).json({ message: prettyError });
    }

    Logger.error("Error in createRecipe:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function getRecipes(req, res) {
  try {
    const query = {};
    const { author, category } = req.query;

    if (author) {
      if (!isValidObjectId(author)) {
        return res.status(400).json({ message: "Invalid author ID" });
      }
      query.author = author;
    }
    if (category) {
      query.category = category;
    }

    const recipes = await Recipe.find({ ...query })
      // eslint-disable-next-line unicorn/no-array-sort
      .sort({ createdAt: -1 });

    return res.status(200).json(recipes);
  } catch (error) {
    Logger.error("Error in getRecipes:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function getRecipeById(req, res) {
  const recipeId = req.params.id;
  Logger.info("-----Fetching recipe by ID:", recipeId);

  try {
    if (!recipeId || !isValidObjectId(recipeId)) {
      return res.status(400).json({ message: "Invalid recipe ID" });
    }

    const recipe = await Recipe.findById(recipeId).populate(
      "author",
      "firstName lastName",
    );

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    return res.status(200).json(recipe);
  } catch (error) {
    Logger.error("Error in getRecipeById:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function editRecipe(req, res) {
  const userId = req.userId;
  const recipeId = req.params.id;
  Logger.info("Editing recipe with ID:", recipeId, "by user:", userId);

  try {
    const recipe = await findAuthorizedRecipe(recipeId, userId);
    const recipeInputs = recipeSchema.parse(req.body);
    const formattedRecipe = formatValues(recipeInputs);

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      recipe._id,
      formattedRecipe,
      { new: true },
    );

    return res.status(200).json(updatedRecipe);
  } catch (error) {
    if (error.message === "Invalid recipe ID") {
      return res.status(400).json({ message: error.message });
    }
    if (error.message === "Recipe not found") {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === "Unauthorized") {
      return res.status(403).json({ message: error.message });
    }
    if (error instanceof ZodError) {
      const prettyError = prettifyError(error);
      Logger.error("Validation error in editRecipe: \n", prettyError);
      return res.status(400).json({ message: prettyError });
    }

    Logger.error("Error in editRecipe:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function deleteRecipe(req, res) {
  const userId = req.userId;
  const recipeId = req.params.id;
  Logger.info("Deleting recipe with ID:", recipeId, "by user:", userId);

  try {
    const recipe = await findAuthorizedRecipe(recipeId, userId);

    await Recipe.findByIdAndDelete(recipe._id);
    return res.status(204).end();
  } catch (error) {
    if (error.message === "Invalid recipe ID") {
      return res.status(400).json({ message: error.message });
    }
    if (error.message === "Recipe not found") {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === "Unauthorized") {
      return res.status(403).json({ message: error.message });
    }
    Logger.error("Error in deleteRecipe:", error);
    return res.status(500).json({ message: error.message });
  }
}
